export const encodeFilter = (filterObj: unknown): string => {
	const jsonString = JSON.stringify(filterObj);
	const base64 = btoa(unescape(encodeURIComponent(jsonString)));
	return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
};

export const createFilter = {
	like: (field: string, pattern: string) => ['like', field, pattern]
};
