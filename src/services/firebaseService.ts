import { db, auth } from '../firebase';
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  serverTimestamp, 
  updateDoc, 
  doc, 
  arrayUnion, 
  arrayRemove,
  onSnapshot
} from 'firebase/firestore';
import { Post, Comment } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export function subscribeToPosts(callback: (posts: Post[]) => void) {
  const q = query(collection(db, 'posts'), orderBy('timestamp', 'desc'));
  return onSnapshot(q, (snapshot) => {
    const posts = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate() || new Date()
    } as Post));
    callback(posts);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, 'posts');
  });
}

export async function createPost(post: Omit<Post, 'id' | 'timestamp' | 'likes'>): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'posts'), {
      ...post,
      likes: [],
      timestamp: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'posts');
    return '';
  }
}

export async function toggleLike(postId: string, userId: string, isLiked: boolean): Promise<void> {
  try {
    const postRef = doc(db, 'posts', postId);
    await updateDoc(postRef, {
      likes: isLiked ? arrayRemove(userId) : arrayUnion(userId)
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `posts/${postId}`);
  }
}

export function subscribeToComments(postId: string, callback: (comments: Comment[]) => void) {
  const q = query(collection(db, `posts/${postId}/comments`), orderBy('timestamp', 'asc'));
  return onSnapshot(q, (snapshot) => {
    const comments = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate() || new Date()
    } as Comment));
    callback(comments);
  }, (error) => {
    handleFirestoreError(error, OperationType.LIST, `posts/${postId}/comments`);
  });
}

export async function addComment(postId: string, comment: Omit<Comment, 'id' | 'timestamp'>): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, `posts/${postId}/comments`), {
      ...comment,
      timestamp: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `posts/${postId}/comments`);
    return '';
  }
}
