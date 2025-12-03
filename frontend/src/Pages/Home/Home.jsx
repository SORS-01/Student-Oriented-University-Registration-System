import React from "react";
import NavigationBar from "../Navigation/Navigation.jsx";
import Footer from "../Footer/Footer.jsx";
import "../Home/Home.css";

{/* ------ Imported Images ------ */}
import TitleImage from '../Images/Hilcoe_Logo-removebg-preview.png';
import Greeting from '../Images/Greeting Image Logo.png';
import Cal_Logo from '../Icons/Calender_logo-removebg-preview.png'
import Academics_Title from '../Images/Academics.png';
import Calander from '../Images/Calendar.png';
import FilledCircle from '../Icons/Filled Circle.png';
import UnFilledCircle from '../Icons/Circled Thin.png';
import Event from '../Icons/Events_Logo-removebg-preview.png';
import Event_Title from '../Images/Events Title.png';
import Graduation from '../Icons/Graduation.png';
import Activities from '../Icons/Chess.png';
import Hackaton from '../Icons/Hacker.png';
import Announcement from '../Icons/Events_Logo-removebg-preview.png';
import AnnouncementTitle from '../Images/Announcements.png';
import NewsIcon from '../Icons/News.png';

function Home (){
  return (
    <div className="HomePage">
      <NavigationBar />
      <section className="GreetingSection">
        <section className="GreetingImage">
          <img src={Greeting} alt="Greeting" width="75%" />
        </section>

        <section className="GreetingLogo">
          <img src={TitleImage} alt="HilCoE Logo" width="85%" />
          <hr style={{ height: "5px", backgroundColor: "rgba(0, 0, 0, 0.452)", width: "85%", float: "left" }} />
          <p>
            Welcome, HilCoE students! Join us on a shared journey toward academic excellence.
            With the resources, guidance, and opportunities we offer, we’re here to support
            and elevate your university experience every step of the way.
          </p>
        </section>
      </section>

      <section className="container">
        {/* ---------------- ACADEMICS SECTION ---------------- */}
        <section className="AcademicsSection">
          <section className="Information">
            <div className="titlePanel">
              <img src={Cal_Logo} alt="Calendar Logo" className="Cal_Logo" width="11%" />
              <img src={Academics_Title} alt="Academics Title" className="Aca_title" width="40%" />
              <img src={Calander} alt="Calendar" width="38%" />
            </div>

            <hr style={{ height: "5px", backgroundColor: "rgba(0, 0, 0, 0.2)", border: "none" }} />

            <div className="descriptionPanel">
              <p>
                Each academic term follows a fixed sequence of events aligned
                precisely with our academic calendar, guiding us step by step
                toward achieving our goal.
              </p>
            </div>

            <div className="scheduling">
              <div className="SCol1">
                    <img src ={FilledCircle}   alt="" width="40%"/>
                    <hr style={{ height: "37px", width: "3px", backgroundColor: "#808080" }}/>
                    <img src ={UnFilledCircle} alt="" width="40%"/>
                    <hr style={{ height: "37px", width: "3px", backgroundColor: "#808080" }}/>
                    <img src ={UnFilledCircle} alt="" width="40%"/>
                    <hr style={{ height: "37px", width: "3px", backgroundColor: "#808080" }}/>
                    <img src ={UnFilledCircle} alt="" width="40%"/>
                    <hr style={{ height: "37px", width: "3px", backgroundColor: "#808080" }}/>
                    <img src ={UnFilledCircle} alt="" width="40%"/>
                    <hr style={{ height: "37px", width: "3px", backgroundColor: "#808080" }}/>
                    <img src ={UnFilledCircle} alt="" width="40%"/>
                    <hr style={{ height: "37px", width: "3px", backgroundColor: "#808080" }}/>
                    <img src ={UnFilledCircle} alt="" width="40%"/>
              </div>

              <div className="SCol2">
                <p className="AcaContent">Registration for Graduate Program Students <br /> <i>02 - 03 June 2025</i></p>
                <p className="AcaContent">Registration for Undergraduate Program Students <br /> <i>03 - 04 June 2025</i></p>
                <p className="AcaContent">Late Registration for ALL <br /> <i>05 June 2025</i></p>
                <p className="AcaContent">Beginning of classNamees for ALL <br /> <i>09 June 2025</i></p>
                <p className="AcaContent">Add/Assessment Registration for ALL <br /> <i>19 - 20 June 2025</i></p>
                <p className="AcaContent">End of className for Graduate Program <br /> <i>31 August 2025</i></p>
                <p className="AcaContent">End of className for Undergraduate Program <br /> <i>07 September 2025</i></p>
              </div>
            </div>
          </section>
        </section>

        {/* ---------------- EVENTS SECTION ---------------- */}
        <section className="EventSection">
          <div className="EventInfo">
            <div className="EventTitle">
              <img src={Event} alt="Event_logo" width="12%" />
              <img src={Event_Title} alt="Events Title" width="40%" />
            </div>
            <hr style={{ height: "5px", backgroundColor: "rgba(0, 0, 0, 0.2)", border: "none", marginBottom: "15px" }} />

            <div className="EventContent">
              <div className="EventContentInfo">
                <img src={Graduation} alt="Graduation" />
                <p><u style={{ fontSize: "20px" }}>Graduation</u> <br /> Celebrate the journey, honor your achievements, and step boldly into what’s next, your future begins here!</p>
              </div>

              <div className="EventContentInfo">
                <img src={Activities} alt="Activities" />
                <p><u style={{ fontSize: "20px" }}>Activities</u> <br /> Get ready to create, connect, and innovate, Activities are here to spark your curiosity and drive your passion!</p>
              </div>

              <div className="EventContentInfo">
                <img src={Hackaton} alt="Hackathons" />
                <p><u style={{ fontSize: "20px" }}>Hackathons</u> <br /> Dive in, build bold ideas, and let your creativity shape the future—innovation starts here!</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- ANNOUNCEMENTS SECTION ---------------- */}
        <section className="AnnouncementsSection">
          <div className="AnnInfo">
            <div className="AnnTitle">
              <img src={Announcement} alt="" width="12%" />
              <img src={Academics_Title} alt="Announcements" width="60%" />
            </div>
            <hr style={{ height: "5px", backgroundColor: "rgba(0, 0, 0, 0.2)", border: "none", marginBottom: "15px" }} />

            <div className="AnnContent">
              <div className="ContentPallet">
                <div className="col1">
                  <div className="Top">
                    <img src={NewsIcon} alt="" width="35%" height="35%" />
                    <h2>News</h2>
                  </div>
                  <p>07 - 18 - 2025</p>
                  <div className="Bottom"></div>
                </div>
                <div className="col2"></div>
              </div>
            </div>
          </div>
        </section>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
