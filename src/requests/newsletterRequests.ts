// fakestoreApi has no newsletter endpoint
export const subscribeToNewsletter = async (email: string): Promise<void> => {
    void email;
    await new Promise((resolve) => setTimeout(resolve, 600));
};