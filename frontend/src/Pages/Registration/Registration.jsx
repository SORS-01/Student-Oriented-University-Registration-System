import React from 'react';
import NavigationBar from '../Navigation/Navigation';
import "./Registration.css";

{/*---- Imported Image -----*/ }
import Task from "../Icons/Task.png";
import AddNew from "../Icons/Add New.png";
import Info from "../Icons/Info Squared.png";
import HandClear from "../Icons/Hand-Clear.png";
import FilledWhiteCircle from "../Icons/WhiteFilledCircle.png";
import WhiteCircle from "../Icons/WhiteCircle.png";
import Uploaded from "../Icons/Upload File 2.png";
import Download from "../Icons/Download.png";
import Bank from "../Icons/Banking Logos/Bank.png";

{/* ----------  Bank Logos Images   -------- */ }
import CBE from "../Icons/Banking Logos/CBE-icon.png";
import Awash from "../Icons/Banking Logos/Awash Bank-icon.png";
import Dashen from "../Icons/Banking Logos/Dashen Bank-icon.png";
import Abyssinia from "../Icons/Banking Logos/Bank of Abyssinia-icon.png";
import Wegagen from "../Icons/Banking Logos/Wegagen Bank-icon.png";
import Hibret from "../Icons/Banking Logos/Hibret Bank-icon.png";
import Nib from "../Icons/Banking Logos/Nib International-icon.png";
import Zemen from "../Icons/Banking Logos/Zemen Bank-icon.png";
import Amhara from "../Icons/Banking Logos/Amhara Bank-icon.png";
import Buna from "../Icons/Banking Logos/Bunn Bank-icon.png";
import Brehan from "../Icons/Banking Logos/Brehan Bank-icon.png";
import Abay from "../Icons/Banking Logos/Abay Bank-icon.png";
import ZamZam from "../Icons/Banking Logos/ZamZam Bank-icon.png";
import Ahadu from "../Icons/Banking Logos/Ahadu Bank-icon.png";

function Registration() {
    return (
        <section className='UpperContainer'>
            <NavigationBar />

            <section className="containerr">
                <nav className="NavigationBar">
                    <button className="icon" id="RegisterIcon">
                        <img src={Task} alt="" />
                    </button>
                    <hr style={{ height: "85px" }} />
                    <button className="icon" id="AddIcon">
                        <img src={AddNew} />
                    </button>
                    <hr style={{ height: "85px" }} />
                    <button className="icon" id="DropIcon">
                        <img src={Info} />
                    </button>
                </nav>

                <section className="Content">
                    <section className="BaseDisplay">
                        <div className="MainRegistrationTitle">
                            <img src={HandClear} alt="" style={{ width: "10%", height: "30%" }}
                            />
                            <h1><u>Registration</u></h1>
                        </div>
                        <div className="BaseExplanation">
                            <p>
                                <b>Welcome to the Student Course Registration Page! </b><br/><br/>
                                This page is your one-stop hub for managing your academic course registration.
                                Here, you can easily register for your semester courses based on your batch or
                                add any courses you may have missed in previous terms. To make your registration
                                smoother, the page also provides complete banking details for the university’s
                                partner banks — so you can conveniently make payments through the bank that works
                                best for you.
                            </p><br />
                        </div>
                        <div className="IconExplanation">
                            <img src={Task} alt="" />
                            <label htmlFor="">Semester Course <br />Registration</label>
                            <img src={AddNew} />
                            <label htmlFor="">Add Course <br />Request</label>
                            <img src={Info} />
                            <label htmlFor="">Schools Banking <br />Information</label>
                        </div>
                    </section>
                    <section className="RegisterationPanel">
                        <section className="RegTitle">
                            <img src={HandClear} alt="" style={{ width: "60px", height: "60px" }} />
                            <h1 className="RegTitleH1"><u>Registration</u></h1>
                            <div>
                                <img src={FilledWhiteCircle} className="Check" width="30px" height="30px" />
                                <hr style={{ width: "100px", height: "1px", backgroundColor: "white" }} />
                                <img src={WhiteCircle} className="Check" width="30px" height="30px" />
                                <hr style={{ width: "100px", height: "1px", backgroundColor: "white" }} />
                                <img src={WhiteCircle} className="Check" width="30px" height="30px" />
                            </div>
                        </section>
                        <p className="RegParagraph">
                            <b></b>
                        </p>
                        <section className="Selection">
                            <h2>Course Selection</h2>
                            <hr style={{width: "94.2%", float: "left"}} />
                            <table border="" cellSpacing="5px" cellPadding="10px" className="CourseContent">
                                <tbody>
                                    <tr className="Header">
                                        <td className="CheckBox">
                                            <input type="checkbox" className="CB" />
                                        </td>
                                        <td className="CourseID">Course Code</td>
                                        <td className="CourseTitle">Course Title</td>
                                        <td className="CreditHour">Credit Hour</td>
                                        <td className="CourseFee">Payment Fee</td>
                                    </tr>
                                </tbody>
                                <tbody>
                                    <tr>
                                        <td className="CheckBox">
                                            <input type="checkbox" className="CB" />
                                        </td>
                                        <td className="CourseID"></td>
                                        <td className="CourseTitle"></td>
                                        <td className="CreditHour"></td>
                                        <td className="CourseFee"></td>
                                    </tr>
                                </tbody>
                                <tbody>
                                    <tr>
                                        <td className="CheckBox">
                                            <input type="checkbox" className="CB" />
                                        </td>
                                        <td className="CourseID"></td>
                                        <td className="CourseTitle"></td>
                                        <td className="CreditHour"></td>
                                        <td className="CourseFee"></td>
                                    </tr>
                                </tbody>
                                <tbody>
                                    <tr>
                                        <td className="CheckBox">
                                            <input type="checkbox" className="CB" />
                                        </td>
                                        <td className="CourseID"></td>
                                        <td className="CourseTitle"></td>
                                        <td className="CreditHour"></td>
                                        <td className="CourseFee"></td>
                                    </tr>
                                </tbody>
                                <tbody>
                                    <tr>
                                        <td className="CheckBox">
                                            <input type="checkbox" className="CB" />
                                        </td>
                                        <td className="CourseID"></td>
                                        <td className="CourseTitle"></td>
                                        <td className="CreditHour"></td>
                                        <td className="CourseFee"></td>
                                    </tr>
                                </tbody>
                            </table>
                            <button type="submit" value="Submit" className="SubmitButton">Submit</button>
                        </section>
                        <section className="Payment">
                            <h2>Course Payment</h2>
                            <hr style={{width: "94%", float: "left"}} />
                            <form id="PaymentInputForm" action="">
                                <div>
                                    <fieldset>
                                        <legend>Account Number</legend>
                                        <input type="text" id="AccountNumber" className="PaymentInputInformation" />
                                    </fieldset>
                                </div>
                                <div>
                                    <fieldset>
                                        <legend>Bank</legend>
                                        <select name="" id="BankName" className="PaymentInputInformation">
                                            <option value=" " default hidden></option>
                                            <option value="CBE">Commercial Bank of Ethiopia (CBE) </option>
                                            <option value="Awash Bank">Awash Bank</option>
                                            <option value="Dashen Bank">Dashen Bank</option>
                                            <option value="Bank of Abyssinia">Bank of Abyssinia</option>
                                            <option value="Wegagen Bank">Wegagen Bank</option>
                                            <option value="Hibret Bank">Hibret Bank</option>
                                            <option value="Nib International Bank">Nib International Bank</option>
                                            <option value="Zemen Bank">Zemen Bank</option>
                                            <option value="Amhara Bank">Amhara Bank</option>
                                            <option value="Bunna Bank">Bunna Bank</option>
                                            <option value="Berhan Bank">Berhan Bank</option>
                                            <option value="Abay Bank">Abay Bank</option>
                                            <option value="ZamZam Bank">ZamZam Bank</option>
                                            <option value="Ahadu Bank">Ahadu Bank</option>
                                        </select>
                                    </fieldset>
                                </div>
                                <div className="fileInputBackground">
                                    <label htmlFor="fileUpload" className="Proof">
                                        <img src={Uploaded} alt="Click to upload"
                                            style={{ width: "100px", height: "100px", cursor: "pointer" }} />
                                        <p>Upload Reciet</p>
                                    </label>
                                    <input type="file" id="fileUpload" style={{ display: "none" }} className="PaymentInputInformation"
                                        accept=".pdf, image/png, image/jpeg" />
                                </div>
                                <div>
                                    <fieldset>
                                        <legend>Transaction ID</legend>
                                        <input type="text" id="TransactionID" className="PaymentInputInformation" />
                                    </fieldset>
                                </div>
                                <div>
                                    <fieldset>
                                        <legend>Total Amount</legend>
                                        <input type="text" id="TotalAmount" className="PaymentInputInformation" value="------"
                                            readonly />
                                    </fieldset>
                                </div>
                                <div>
                                    <fieldset>
                                        <legend>Additional Information</legend>
                                        <textarea name="" id="AdditionalInformation" className="PaymentInputInformation"></textarea>
                                    </fieldset>
                                </div>
                                <div>
                                    <input type="button" name="Back" value="Back" className="SendingBack" />
                                    <input type="button" name="Submit" value="Submit" className="SubmittingPayment" />
                                </div>
                            </form>
                        </section>
                        <section className="FinaceReciet">
                            <hr style={{width: "95%", marginRight: "5%"}} />
                            <section className="FinaceRecietContent">
                                <div className="StudentInformations">
                                    <form action="">
                                        <fieldset>
                                            <legend>Student Information</legend>
                                            <fieldset>
                                                <legend>Full Name: </legend>
                                                <input type="text" readonly />
                                            </fieldset>
                                            <fieldset>
                                                <legend>Studen ID</legend>
                                                <input type="text" readonly />
                                            </fieldset>
                                            <fieldset>
                                                <legend>Program</legend>
                                                <input type="text" readonly />
                                            </fieldset>
                                            <fieldset>
                                                <legend>Batch</legend>
                                                <input type="text" readonly />
                                            </fieldset>
                                            <fieldset>
                                                <legend>Contact Information</legend>
                                                <input type="text" readonly />
                                            </fieldset>
                                            <fieldset>
                                                <legend>Year of Enrolment</legend>
                                                <input type="text" readonly />
                                            </fieldset>
                                        </fieldset>
                                    </form>

                                </div>
                                <div className="CoursesTaken">
                                    <form action="">
                                        <fieldset>
                                            <legend>Course Information</legend>
                                            <table>
                                                <tr></tr>
                                                <tr>
                                                    <td>Total Amount</td>
                                                    <td>XXXX.XX</td>
                                                </tr>
                                            </table>
                                        </fieldset>
                                    </form>
                                </div>
                                <div className="TransactionInformation">
                                    <form action="">
                                        <fieldset>
                                            <legend>Transaction Information</legend>
                                            <table cellSpacing="5px" style={{ width: "100%" }}>
                                                <tbody>
                                                    <tr>
                                                        <td><u>Registration Reciet ID</u>: <label className="RRID">dslddncknfkne</label>
                                                        </td>
                                                        <td><u>Transaction ID</u>: <label className="TID">RF231X3201231WD</label></td>
                                                    </tr>
                                                </tbody>
                                                <tbody>
                                                    <tr>
                                                        <td><u>Account Number</u>: <label className="A_Number">1000023456789</label>
                                                        </td>
                                                        <td><u>Bank</u>: <label className="BankName">Commercial Bank of Ethiopia</label>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                                <tbody>
                                                    <tr>
                                                        <td><u>Amount Payed</u>: <label className="AmPayed"></label></td>
                                                        <td rowspan="2" className="DownloadRecite">
                                                            <div className="DownloadContent">
                                                                <img src={Download} alt="" style={{ width: "30px", height: "30px" }} />
                                                                <label htmlFor="">Download Reciet</label>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                                <tbody>
                                                    <tr>
                                                        <td><u>Date of Payment</u>: <label className="DAP"></label></td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </fieldset>
                                    </form>
                                </div>
                            </section>
                        </section>
                    </section>
                    <section className="AddPanel">
                        <div className="ApplySection">
                            <h1>Add Course Request</h1>
                            <hr />
                            <table cellSpacing="5px" cellPadding="10px" className="CourseContent">
                                <tbody>
                                    <tr>
                                        <td className="CheckBox"></td>
                                        <td className="CourseID">Course Code</td>
                                        <td className="CourseTitle">Course Title</td>
                                        <td className="CreditHour">Credit Hour</td>
                                        <td className="CourseFee">Payment Fee</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div className="RequestResponceSection">

                        </div>
                    </section>
                    <section className="AccountInfo">
                        <div className="AccountInfoHeader">
                            <img src={Bank} alt="" style={{ width: "50px", height: "50px" }} />
                            <h1>Bank Acount Detials</h1>
                        </div>
                        <hr style={{width:"95%", float: "left"}}/>
                        <section className="AccountContent">
                            {/*!-- Page One of Account information--*/}
                            <div className="AccountInfoPageOne">
                                <div>
                                    <img src={CBE} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Commercial Bank of Ethiopia</u><br /> acc: 1000023456789</p>
                                </div>
                                <div>
                                    <img src={Awash} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Awash Bank</u><br /> acc: 0111122233344</p>
                                </div>
                                <div>
                                    <img src={Dashen} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Dashen Bank</u><br /> acc: 3000456789123</p>
                                </div>
                                <div>
                                    <img src={Abyssinia} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Bank of Abyssinia</u><br /> acc: 4000567891234</p>
                                </div>
                                <div>
                                    <img src={Wegagen} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Wegagen Bank</u><br /> acc: 5000678912345</p>
                                </div>
                                <div>
                                    <img src={Hibret} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Hibret Bank</u><br /> acc: 6000789123456</p>
                                </div>
                                <div>
                                    <img src={Nib} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Nib International Bank</u><br /> acc: 7000891234567</p>
                                </div>
                                <div>
                                    <img src={Zemen} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Zemen Bank</u><br /> acc: 8000902345678</p>
                                </div>
                                <button className="AccountInfoNextPage">Next</button>
                            </div>

                            {/*!-- Page Two of Account information--*/}
                            <div className="AccountInfoPageTwo">
                                <div>
                                    <img src={Amhara} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Amhara Bank</u><br /> acc: 9000123456789</p>
                                </div>
                                <div>
                                    <img src={Buna} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Bunna Bank</u><br /> acc: 00550647015300</p>
                                </div>
                                <div>
                                    <img src={Brehan} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Berhan Bank</u><br /> acc: 1100112233445</p>
                                </div>
                                <div>
                                    <img src={Abay} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Abay Bank</u><br /> acc: 1200223344556</p>
                                </div>
                                <div>
                                    <img src={ZamZam} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>ZemZem Bank</u><br /> acc: 1300334455667</p>
                                </div>
                                <div>
                                    <img src={Ahadu} alt="" style={{ width: "60px", height: "60px" }} />
                                    <hr
                                        style={{ width: "2px", height: "55px", padding: "0px", margin: "0px", backgroundcolor: "white", border: "none" }} />
                                    <p><u>Ahadu Bank</u><br /> acc: 1400445566778</p>
                                </div>
                                <button className="AccountInfoBackPage">Back</button>
                            </div>
                        </section>
                    </section>
                </section>
            </section>
        </section>
    );
}
export default Registration;
