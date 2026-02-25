import zod from 'zod';

const EmailSchema = zod.string().email('Invalid email format').max(255, 'Email cannot be longer than 255 characters');

export class Email {
    private readonly value: string;

    constructor(value: string) {
        const validation = EmailSchema.safeParse(value);
        if (!validation.success) {
            throw new Error(validation.error.issues[0]?.message);
        }
        this.value = value;
    }

    getValue(): string {
        return this.value;
    }
}