import React, {Component,Fragment} from 'react';

class CourseList extends Component{


    state = {
        isEdit:false
    }


    renderCourse = () => {
        return(
            <li>
                <span>{this.props.details.name}</span>
                <button onClick={() => this.toggleState()}>Edit Course</button>
                <button onClick={() => this.props.deleteCourse(this.props.index)}>Delete Course</button>
            </li>
        )
    }


    updateCourseItem = (e) => {
        e.preventDefault();
        this.props.editCourse(this.input.value, this.props.index);
        this.toggleState();
    }

    renderUpdateForm = () => {
        return(
            <form onSubmit={this.updateCourseItem}>
                <input type="text" ref={(v) => this.input = v} defaultValue={this.props.details.name} />
                <button>Update Course</button>
            </form>
        )
    }



    toggleState = () => {
        let {isEdit} = this.state;
        this.setState({
            isEdit:!isEdit
        })
    }

    render(){
        return(
            <Fragment>
                { this.state.isEdit ? this.renderUpdateForm() : this.renderCourse()}
            </Fragment>
        )
    }
}
export default CourseList;