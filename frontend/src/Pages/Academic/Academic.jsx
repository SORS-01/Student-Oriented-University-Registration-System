import React from 'react';
import NavigationBar from '../Navigation/Navigation';
import '../Academic/Academic.css';

{/* Importing the Images */}
import TestAccount from "../Icons/Test Account.png";
import Search from "../Icons/Search.png";
import CourseBackground from "./Course Code Images/Course Background.jpg";
import BackArrow from "../Icons/Back Arrow.png";


function Academics() {
    return (
        <section className="AcademicsContent">
            <NavigationBar />
            <section className="CourseInformationPanel">
                <div className="CourseSearchInfo">
                    <div className="BlackCover">
                        <div className="ProfileButton">
                            <img src={TestAccount} alt="" width="50px" height="50px" />
                        </div>
                        <h1>Course Listing Dashboard</h1>
                        <div className="SearchBar">
                            <div className="SearchDesign">
                                <input type="search" name="" id="SeachBarInput" placeholder="Search" />
                                <img src={Search} alt="" width="40px" height="40px" />
                            </div>
                        </div> 
                    </div>
                </div>
                <div className="CourseSearchContent">
                    <div className="CoursePanelTemp">
                        <img src={CourseBackground} alt="" width="100%" height="100%" className="CourseCodeIMG" />
                        <input type="text" value="Computer Network" className="CourseTitle" />
                        <input type="text" value="Credit Hour" className="CouseCreditHour" />
                        <input type="text" value="Course Type" className="CourseType" />
                        <textarea name="Description" id="" className="CourseDescription">This is the course Content</textarea>
                    </div>
                </div>
            </section>
            <section className="StudentsPersonalInformation">
                <div className="StudentInformation">
                    <form action="">
                        <fieldset>
                            <img src={BackArrow} alt="" width="50px" height="50px" ID="BackImage" />
                        </fieldset>
                        <fieldset>
                            <input type="text" readonly />
                        </fieldset>
                        <fieldset>
                            <legend>Student ID</legend>
                            <input type="text" readonly />
                        </fieldset>
                        <fieldset>
                            <legend>CGPA</legend>
                            <input type="text" readonly />
                        </fieldset>
                        <fieldset>
                            <legend>Batch</legend>
                            <input type="text" readonly />
                        </fieldset>
                        <fieldset>
                            <legend>Phone Number</legend>
                            <input type="text" readonly />
                        </fieldset>
                        <fieldset>
                            <legend>Program</legend>
                            <input type="text" readonly />
                        </fieldset>
                        <fieldset>
                            <legend>Academics Year</legend>
                            <input type="text" readonly />
                        </fieldset>
                    </form>
                </div>
                <div className="CourseTakenContent">
                    <fieldset className="YearTemplate">
                        <legend>2025</legend>
                        <div className="">
                            <h1>Season_Title</h1>
                            <table border="" cellspacing="5px">
                                <tr className="CourseHistoryheader">
                                    <td className="CC">Course Code</td>
                                    <td className="CT">Course Title</td>
                                    <td className="CH">Credit Hour</td>
                                    <td className="GradeValue">Grade</td>
                                    <td className="PointsValue">Point</td>
                                </tr>
                                <tr className="CourseCont">
                                    <td className="CC">CS---</td>
                                    <td className="CT">XXXX XXXX XXXX</td>
                                    <td className="CH">XX</td>
                                    <td className="GradeValue">A+</td>
                                    <td className="PointsValue">XX.XX</td>
                                </tr>
                                <tr className="GPA_Calculation">
                                    <td className="Comulatative_GPA" colspan="4">GPA</td>
                                    <td className="Value_GPA">X.XX</td>
                                </tr>
                            </table>
                        </div>
                    </fieldset>
                </div>
            </section>
        </section>
    );
}

export default Academics;