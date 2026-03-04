import styles from './Heading.module.css'
 export function Heading(props) {
   console.log(props)
    return (
        <h1>{props.children}</h1>
    )
 }