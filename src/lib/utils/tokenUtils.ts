export const saveToken = (token: string) => {
	localStorage.setItem('token', token);
	const expiresAt = new Date();
	expiresAt.setHours(expiresAt.getHours() + 1); // +1 час
	localStorage.setItem('token_expires', expiresAt.toISOString());
};
