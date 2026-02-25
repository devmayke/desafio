import zod from "zod";

const PasswordSchema = zod.string().min(8, 'Password must be at least 8 characters long').max(100, 'Password cannot be longer than 100 characters');

export class Password {
    private readonly value: string;

    constructor(value: string) {
        const validation = PasswordSchema.safeParse(value);
        if (!validation.success) {
            throw new Error(validation.error.issues[0]?.message);
        }
        this.value = value;
    }

    getValue(): string {
        return this.value;
    }
}