export const getCurrentYear = (date?: Date) => {
	if (!date) return new Date().getFullYear();

	return date.getFullYear();
};
