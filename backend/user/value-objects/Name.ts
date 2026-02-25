

import zod from 'zod';  

const NameSchema = zod.string().min(1, 'Name cannot be empty').max(255, 'Name cannot be longer than 255 characters');



export class Name {
    private readonly value: string;

    constructor(value: string) {
        const validation = NameSchema.safeParse(value);
        if (!validation.success) {
            throw new Error(validation.error.issues[0]?.message);
        }
        this.value = value;
    }

    getValue(): string {
        return this.value;
    }
}