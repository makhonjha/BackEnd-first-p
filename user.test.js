const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../index")
const User = require("../models/User");
const dotenv = require("dotenv");
const Test = require("supertest/lib/test");

dotenv.config();

beforeAll(async () => {
    if (!TEST_URI) throw new Error("please set TEST_MONGO_URI or ATLES_URI or LOCAL_MONGO_URI in env to run test");
    await mongoose.connect(TEST_URI);


});


afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.connection.close();

});
beforeEach(async () => {
    await User.deleteMany({});

});


Test("create a user -> POST /user", async () =>{
    const res = await request(app)
    .post("/users")
    .send({name:'xolani',email:'xmafetho@gmail.com'})
    .expect(201);

    expect(res.body).toHaveProperty('_id');
    expect(res.body.name).toBe('xolani');
    expect(res.body.email).toBe('xmafetho@gmail.com');

})

test ('Get user -> Get /user', async() => {
    await User.create({ name:'TEST',email: 'test@gmail.com'})
    const res = await request(app)
    .get('/users')
    .expect(200)

expect(Array.isArray(res.body)).toBe(true)
expect(res.body.length).toBe(1);
expect(res.body[0].email ).toBe('test@gmail.com')
})
test('Reject creating user with existing email',async () => {
    await User.create({name:'A',email:'dup@gmail.com'})
    const res= await request(app)
    .post('/user')
    .send({name:'B', email: 'dup@gmail.com'})
    expect(400);

    expect(res.body).toHaveProperty('error')
})
