export default ()=>({
    port:process.env.PORT,
    db:{
        url:process.env.DB_URL
    },
    email:{
        user:process.env.Email,
        pass:process.env.Password
    },
    Access:{
        JWB_SECRET:process.env.JWB_SECRET
    },
    Google:{
        GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID,
        GOOGLE_CLIENT_SECRET:process.env.GOOGLE_CLIENT_SECRET
    }
})