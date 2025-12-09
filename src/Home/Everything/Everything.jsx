import peper from "../../assets/Home/Everything/peper.svg";
import cicle_1 from "../../assets/Home/Everything/cicle_1.svg";
import income from "../../assets/Home/Everything/income.svg";
import square from "../../assets/Home/Everything/square.svg";
import total_like from "../../assets/Home/Everything/total_like.svg";
import "./Everything.css";
import Button from "../../component/Button/Button"

function Everything() {
  let everythingArray = [
    "Real-time data",
    "End-to-end encyption",
    "FDIC Insured",
    "REST API enabled",
  ];

  return (
    <div className="everything">
      <div className="everything-container-1">
        <img className="peper relative z-10 " src={peper} alt="peper" />
        <img className="cicle_1 absolute z-0" src={cicle_1} alt="cicle_1" />
        <img className="square absolute z-0" src={square} alt="square" />
        <img className="income absolute z-20" src={income} alt="income" />
        <img className="total_like absolute z-20" src={total_like} alt="" />
      </div>
      <div className="everything-container-2">
        <h1 className="black-olive font-black text-2xl">
          Everything you <br />
          need in one <span className="bg-orange-200"> plac</span>e
        </h1>
        <ul >
          {everythingArray.map((item) => (
            <li className="orange text-xl font-medium">
                <b className="black-olive">{item}</b>
                <b className="black-olive">&#8594;</b>
            </li>
          ))}
        </ul>
        <Button text="Try it Out Free" bg="orange"/>
      </div>
    </div>
  );
}
export default Everything;
