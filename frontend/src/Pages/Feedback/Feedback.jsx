import React from "react";
import NavigationBar from "../Navigation/Navigation.jsx";
import Footer from "../Footer/Footer.jsx";
import "../Feedback/Feedback.css";

function Feedback() {
  return (
    <div className="FeedbackPage">
      <NavigationBar />
      {/* Contact Information Section */}
      <section className="ContactInformation">
        <h1>Contact Information</h1>

        <div className="ContactBlock">
          <h2>General Support</h2>
          <hr style={{ height: "2px" }} />
          <ul type="circle">
            <li><b>Phone Number: </b>+251 11 6636767</li>
            <li><b>Email: </b>support@hilcoe.net</li>
          </ul>
        </div>

        <div className="ContactBlock">
          <h2>Technical Support (IT Helpdesk)</h2>
          <hr style={{ height: "2px" }} />
          <ul type="circle">
            <li><b>Phone Number: </b>+251 111 564900</li>
            <li><b>Email: </b>ithelpdesk@hilcoe.net</li>
          </ul>
        </div>

        <div className="ContactBlock">
          <h2>Academic Services</h2>
          <hr style={{ height: "2px" }} />
          <ul type="circle">
            <li><b>Phone Number: </b>+251 111 564888</li>
            <li><b>Email: </b>academics@hilcoe.net</li>
          </ul>
        </div>

        <div className="ContactBlock">
          <h2>Financial Services</h2>
          <hr style={{ height: "2px" }} />
          <ul type="circle">
            <li><b>Phone Number: </b>+251 11 6676773</li>
            <li><b>Email: </b>finance@hilcoe.net</li>
          </ul>
        </div>
      </section>

      {/* Feedback Section */}
      <section className="FeedbackSection">
        <div className="Feed1">
          <h2>FEEDBACK</h2>
          <hr style={{ width: "100%", height: "5px", backgroundColor: "rgba(0,0,0,0.5)", border: "none" }} />
          <p>
            We’re all ears. This feedback section is your space to speak up
            whether you’ve got a bright idea, a quick suggestion, or something
            that’s been bugging you. Your voice helps us shape a campus experience
            that actually works for you. Every message you send is read, considered,
            and used to make things better.
          </p>
          <ul type="circle">
            <li><b>Click the comment box</b> on the right</li>
            <li><b>Type in your feedback</b>, short or long</li>
            <li><b>Hit Submit</b> when you’re done.</li>
          </ul>
        </div>

        <div className="Feed2">
          <form>
            <div>
              <textarea 
                name="FeedbackInfoText" 
                placeholder="Give us your definitely un-monitored comment"
              />
            </div>
            <br />
            <input type="button" value="Submit" />
          </form>
        </div>
      </section>

      {/* Rating Section */}
      <section className="RatingSection">
        <h2>Your Voice, Your Value <br /> Rate and Be Heard!</h2>
        <div className="Para">
          <p>
            Every rating you give helps us understand how well we're meeting
            your needs and where we can do better. It’s a quick way to share
            your experience, and it directly shapes the improvements we make.
            Your feedback isn’t just data — it’s direction. Let us know what’s
            working and what’s not, so we can keep building a site that truly
            serves you. How would you rate your experience with the school's portal?
          </p>
        </div>

        {/* Rating blocks */}
        <div className="block Anger"><div></div><p>Frustrating</p></div>
        <div className="block Sad"><div></div><p>Unsatisfactory</p></div>
        <div className="block Neutral"><div></div><p>Okay</p></div>
        <div className="block Satisfied"><div></div><p>Satisfactory</p></div>
        <div className="block VerySatisfied"><div></div><p>Thrilling</p></div>
      </section>

    <Footer />
    </div>
  );
}

export default Feedback;
