/** Opens the one sign-in dialog (rendered in the root layout) from anywhere. */
export const signIn = $state({ open: false });

export const openSignIn = () => {
	signIn.open = true;
};
