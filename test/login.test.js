require('dotenv').config();
const request = require('supertest');
const { expect } = require('chai');
const postLogin = require('../fixtures/postLogin.json')



describe('Testes de login',()=>{

    describe('POST /login ',()=>{
        it('Deve retornar 200 com token em string quando usar credenciais válidas',async ()=>{

                const bodyLogin ={...postLogin}
                const resposta = await request(process.env.BASE_URL)
                    .post('/login')
                    .set('Content-Type','application/json')
                    .send( bodyLogin)
                    console.log(resposta.status);
                    console.log(resposta.body);

                    expect(resposta.status).to.be.equal(200);
                    expect(resposta.body.token).to.be.a('string');
                     
        })

    })

})