const checkValidatorRules = {
    register: {
        name: 'required',
        email: 'required|email',
        password: 'required|min:6',
    },
    login: {
        email: 'required|email',
        password: 'required',
    },
};

export default checkValidatorRules;
