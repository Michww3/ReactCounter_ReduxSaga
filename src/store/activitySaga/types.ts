export type Post = {
    userId: number;
    id: number;
    title: string;
    body: string;
};

export type ActivityState = {
    loading: boolean;
    posts: Post[];
    error: string | null;
};