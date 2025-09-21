
import { languages } from "../../languages";

export default function Choices(){
    
    const langs = languages.map((lang) => {

       return <div 
            style={{backgroundColor:lang.backgroundColor}} 
            className="languages-inner" 
            key={lang.name}>{lang.name}
            </div>
    })

   return (
    <div className="languages">
        {langs}
   </div>

   )

}