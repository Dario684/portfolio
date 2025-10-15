import ProjectCard from '../components/projectCard';

function Projects () {
        const projects = [
            {   title : "Progetto prenotazione Ristorante",
                description : "Apllicazione web per la prenotazione di tavoli di un ristoante, realizzato con react",
                link: "https://github.com/Dario684/GestionePrenotazioni"
            },
            { title : "Progetto Biblioteca",
                decsription : "Apllicazione backend Django che prevede la presenza di template per gestire i prestiti di libri di una biblioteca con presenza di template html",
                link : "https://github.com/Dario684/Biblioteca_def"
            },
            { title : "Todolist",
                decsription : "Apllicazione frontend e backend in Laravel per gestire le attività da fare in una giornata",
                link : "https://github.com/Dario684/ITS_esercitazioni"
            },
            {title: "Progetto Meteo",
                decsription : "Applicazione completa backend e frontend con backend in javascript e frontend in react relativa allo sviluppo di un app del meteo",
                link : "https://github.com/Dario684/meteo_def"
            }

        ];

            return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">I Miei Progetti</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );

}

export default Projects;