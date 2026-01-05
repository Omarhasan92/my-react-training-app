function Salaam ( { isLoggedIn } )
{
   if (isLoggedIn) {
    return <h2>Welcome Back</h2>
   } else
   {
       return <h2>Please log in</h2>
   }
    
}
export default Salaam;