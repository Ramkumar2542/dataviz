import { AppContext, IAuth } from "@/interfaces/auth.interface";
import { IAuthPayload } from "@/interfaces/datasource.interface";
import { AuthService } from "@/services/auth/AuthService";

export const authResolver = {
    Query: {
        async checkCurrentUser(_:undefined,__:undefined, contextValue:AppContext) {
            const {req} = contextValue;
            return {
                user:{
                    id:req.currentUser?.userId,
                    email:req.currentUser?.email
                },
                projectIds:[],
                collections:[]
            }
        }
    },
    Mutation: {
        async loginUser(_:undefined,args:{email:string,password:string},contextValue:AppContext){
            const user: IAuth = {email:args.email,password:args.password};
            const result :IAuthPayload= await AuthService.login(user,contextValue);
            return result;
        },
        async registerUser(_:undefined,args:{user:IAuth},contextValue:AppContext){
            const result:IAuthPayload = await AuthService.register(args.user,contextValue);
            return result;
        },
        async logout(_:undefined,__:undefined,contextValue:AppContext){
            const result = AuthService.logout(contextValue);
            return {
                message:result
            };
        }
    }

};