export default function List(){return <><h1>Register</h1><ol>{Array.from({length:30},(_,i)=><li key={i}>Name {i+1}</li>)}</ol></>;}
