import Everything from "./Everything/Everything";
import Feature from "./Feature/Feature";
import Header from "./Header/Header";
import Pricing from "./Pricing/Pricing";

function Home (){
    return (
        <>
        <Header/>
        <Feature/>
        <Everything/>
        <Pricing/>
        </>
    )
}

export default Home;