const Part = (props) => {
  return (
    <p>{props.name} {props.exercises}</p>
  )
}

const Total = (props) => {

    const total = props.course.parts.reduce((suma, part) => {
       return suma + part.exercises
    }, 0)

    return (
        <b>total of {total} exercises</b>
    )
}

const Content = (props) => {
  return (
    <div>
        {props.course.parts.map(part => 
          <Part key={part.id} name={part.name} exercises={part.exercises}/>
        )}
    </div>
  )
}

const Header = (props) => {
  return (
    <h1>{props.course.name}</h1>
  )
}

const Course = ({ course }) => {
  return (
    <div>
      <Header course={course} />
      <Content course={course} />
      <Total course={course} />
    </div>
  )
}

export default Course