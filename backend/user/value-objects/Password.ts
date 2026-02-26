import zod from "zod";

const PasswordSchema = zod.string().min(8, 'A senha deve ter no mínimo 8 caracteres').max(100, 'A senha não pode ultrapassar 100 caracteres');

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