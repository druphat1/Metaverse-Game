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
        test('Sign In succeed if the username and password are correct',async()=>{
            const username = `kirat-${Math.random}`;
            const password = "1234566";
            await axios.post(`${BACKEND_URL} /api/v1/signup`,{
                username,
                password
            });
            const response = await axios.post(`${BACKEND_URL} /api/v1/signin`,{
                username,
                password
            });
            except(response.statusCode).toBe(200);
            except(response.body.token).toBeDefined();
        })
        test('Sign in fail if the username and password are incorrect ',async()=>{
            const username = `kirat-${Math.random}`;
            const password = "12334567";
            await axios.post(`${BACKEND_URL} /api/v1/signup`);
            const response = await axios.post(`${BACKEND_URL} /api/v1/signin`,async()=>{
                username : "WrongNumber",
                password 
            })
            except(response.statusCode).toBe(403)
        })
    })
    describe("User Information endpoints",()=>{
        let token = "";
        beforeAll(async()=>{
            const username = `kirat-${Math.random}`
            const password = "123456"
            await axios.post(`${BACKEND_URL}/api/v1/signup`,{
                username,
                password,
                type:"admin"
            });
            const response = await axois.post(`${BACKEND_URL}/api/v1/signin`,{
               username,
               password
            })
        })
        test("User can update their metadata with the wrong avatar id",async()=>{
            const response = await axois.post(`${BACKEND_URL}/api/v1/user/metadata`,{
                avatarId: "123123"
            },{
                headers:{
                    "authorization": `Bearer${token}`
                }
            })
            except(response.statusCode).toBe(400);
        })
        test("User can update their metadata with the right avatar id",()=>{
            except(1).toBe(1);
        })
        test("User is not able to update their metadata if the auth header is not present ",async()=>{
            const response = await axios.post(`${BACKEND_URL}/api/v1/user/metadata`,{
                avatarId,
            })
            except(response.statusCode).toBe(403);
        })
        token = response.data.token;
    })
    describe("User avatar information",()=>{
          let avatarId;
          let token;
          let userId;
          beforeAll(async()=>{
              const username = `kirat-${Math.random}`;
            const password = "12334567";
            await axios.post(`${BACKEND_URL} /api/v1/signup`);
            const response = await axios.post(`${BACKEND_URL} /api/v1/signin`,async()=>{
                username : "WrongNumber",
                password 
            })
            userId = signUpResponse.data.userId;
            
          })
    })
    //describe a block