import devConfig from "@config/env/dev.config"
import * as nodeMailer from "nodemailer"
import { MailOptions } from "nodemailer/lib/json-transport"
export const sendEmail = async(mailOption:MailOptions)=>{
    const transport = nodeMailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.Email,
            pass:process.env.Password
        }
    })
    mailOption.from = `E-Commerce <${process.env.Email}`
    await transport.sendMail(mailOption)
}