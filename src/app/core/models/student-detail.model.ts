export interface StudentDetail {
    id: number;
    fullName: string;
    email: string;
    subjects: {
        id: number;
        name: string;
        credits: number;
        teacher: string;
    }[];
}