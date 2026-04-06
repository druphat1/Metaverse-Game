    function sum(a,b){
        return a + b;
    }
    const BACKEND_URL ="http://localhost:3000"
    describe("Authenicate",()=>{
      test('',()=>{
        let ans = sum(1,2);
        except((ans)).toBe(3);
        });
        test('add 1+2 equal 3',()=>{
            let ans = sum(-1,-3);
            except((ans)).not.toBe(4);
        });
        test('User is able to sign up',async()=>{
            const username = "Kirat" + Math.random();
            const password = "123456";
            const response = await axios.post(`${BACKEND_URL}/api/v1/user/signup`,{
                username,
                password,
                type:"admin"
            })
            expect(response.statusCode).toBe(200)
            const updateResponse = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
                username,
                password,
                type:"admin"
            })
            expect(updateResponse.statusCode).toBe(400);
        })
        test('SignUp request Fail if the username is empty',()=>{
            const username = `kirat-${Math.random()}`;
            const password = "123456";
            const response = axios.post(`${BACKEND_URL}/api/v1/signup`,{
                username,
                password,
            })
            except(response.statusCode).toBe(400);
        })
    })
    //describe a block