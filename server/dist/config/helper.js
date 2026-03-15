export const formatError = (error) => {
    const errors = {};
    error.issues?.map((issue) => {
        errors[issue.path?.[0]] = issue.message;
    });
    return errors;
};
