function projectCard ({title, description, link}) {
    return (
        <div>
            <h2>{title}</h2>
            <p>{description}</p>
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-blue-500">Vedi Progetto</a>
        </div>
    );
 }

 export default projectCard;