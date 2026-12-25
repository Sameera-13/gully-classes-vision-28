export const ADMIN_EMAILS = [
    'sherni13092005@gmail.com',
    'sameera.chauhan.13@gmail.com',
    'singhark94@gmail.com',
];

export const isAuthorizedAdmin = (email?: string | null, role?: string | null): boolean => {
    if (!email) return false;
    const clean = email.toLowerCase().trim();
    if (ADMIN_EMAILS.some(adminEmail => adminEmail.toLowerCase().trim() === clean)) {
        return true;
    }
    return role === 'admin';
};
