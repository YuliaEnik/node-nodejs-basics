const parseEnv = () => {
   const envVariables = process.env;
    
    const variables = Object.entries(envVariables)
        .filter(([key]) => key.startsWith('RSS_'))
        .map(([key, value]) => `${key}=${value}`)
        .join('; ');
 
    if (variables) {
        console.log(variables);
    } else {
        console.log('Variables with RSS_ did not find');
    }
};

parseEnv();
