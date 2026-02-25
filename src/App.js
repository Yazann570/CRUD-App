import React, {Component} from 'react';
import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';

class  App extends Component{
  
  state = {
    courses:[
      {name:'HTML'},
      {name:'JQuery'},
      {name:'CSS'}
    ],
    current:''
  }

  //UpdateCourse
  updateCourse = (e) => {
    this.setState({
      current:e.target.value
    })
  }




  //AddCourse
  addCourse = (e) => {
    e.preventDefault();
    let {current, courses} = this.state;
    if(current !== ''){
      courses.push({name:current});
      this.setState({
        courses,
        current:''
      })
    }
  }


  //DeleteCourse
  deleteCourse = (index) => {
    let {courses} = this.state;
    courses.splice(index,1);
    this.setState({
      courses
    })
  }


  //EditCourse
  editCourse = (value, index) => {
    let {courses} = this.state;
    let course = courses[index];
    course['name'] = value;
    this.setState({
      courses
    })
  }


  render(){
    const {courses} = this.state;
    const courseList = courses.map((course, index) => {
      return <CourseList deleteCourse={this.deleteCourse} index={index} details={course} key={index} editCourse={this.editCourse} />
    });
    return (
    <section className="App">
      <h2>Add Courses</h2>
      <CourseForm current={this.state.current} addCourse={this.addCourse} updateCourse={this.updateCourse} />
      <ul>{courseList.length ? courseList : (<p>No Courses to display; please add a course.</p>)}</ul>
    </section>
    )
  }
}

export default App;
