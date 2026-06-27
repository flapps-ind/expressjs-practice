import express from 'express';

const app = express();

const PORT = process.env.PORT || 3000;

const mockUsers = [
        {id: 1, name: 'John Doe'},
        {id: 2, name: 'Jane Doe'},
        {id: 3, name: 'Bob Smith'},
        {id: 4, name: 'Alice Johnson'},
        {id: 5, name: 'Charlie Brown'},
        {id: 6, name: 'Bob Smith'},
        {id: 7, name: 'Alice Bjorn'}
    ]

//.status(203) output status code 304
app.get("/", (request, response) => {
    response.send({msg: 'Hello World!'});
});

app.get("/api/users", (request, response) => {
    console.log(request.query);
    const { query: {filter, value} } = request;

    if (filter && value) return response.send(mockUsers.filter((user) => user[filter].includes(value)));
    return response.send(mockUsers);
});

//rout parameters
app.get('/api/users/:id', (request, response) => {
    console.log(request.params);
    const parsedId = parseInt(request.params.id);
    console.log(parsedId);
    if (isNaN(parsedId)) {
        return response.status(400).send({error: 'Invalid user ID'});
    }
    const findUser = mockUsers.find((user) => user.id === parsedId);
    if (!findUser) return response.status(404).send({error: 'User not found'});
    return response.send(findUser);
});

app.get("/api/products", (request, response) => {
    response.send([
        {id: 1, name: 'Laptop'},
        {id: 2, name: 'Mouse'},
    ]);
});

app.listen(PORT, () => {
    console.log(`Running on Port ${PORT}`);
});

 