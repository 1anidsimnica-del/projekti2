const projects = [
    {
        title: "School Managing Website",
        description: "Website komplet për menaxhimin e shkollës me panel admin, regjistrim nxënësish, menaxhim mësuesish dhe raportime.",
        tech: ["HTML", "CSS", "JS", "Backend", "Database"],
        github: "https://github.com/1anidsimnica-del/school-management",
        image: "images/school-management.svg",
        demo: "#"
    },
    {
        title: "Logo për App",
        description: "Dizajn profesional logosh për aplikacione mobile, krijuar me Adobe Illustrator me koncepte moderne dhe minimaliste.",
        tech: ["Adobe Illustrator", "Logo Design", "UI/UX"],
        github: "https://github.com/1anidsimnica-del/app-logo-design",
        image: "images/app-logo.svg",
        demo: "#"
    },
    {
        title: "Selling Games Website",
        description: "Platformë e-commerce për shitjen e videolojërave me shportë blerjeje, sistem pagese dhe dizajn tërheqës.",
        tech: ["HTML", "CSS", "JS", "E-Commerce"],
        github: "https://github.com/1anidsimnica-del/games-selling-website",
        image: "images/games-selling.svg",
        demo: "#"
    },
    {
        title: "Logo për Website",
        description: "Identitet vizual dhe logo kreative për website, dizajnuar me Adobe Photoshop dhe Illustrator.",
        tech: ["Adobe Photoshop", "Adobe Illustrator", "Branding"],
        github: "https://github.com/1anidsimnica-del/website-logo-design",
        image: "images/website-logo.svg",
        demo: "#"
    },
    {
        title: "Travel Marketing Design",
        description: "Dizajne kreative dhe materiale marketingu për agjensi udhëtimi, duke përfshirë postera, broshura dhe dizajne social media me Adobe Photoshop dhe Illustrator.",
        tech: ["Adobe Photoshop", "Adobe Illustrator", "Adobe Express", "Marketing", "Design"],
        github: "https://github.com/1anidsimnica-del/travel-marketing-design",
        image: "images/travel-marketing.svg",
        demo: "#"
    },
    {
        title: "Thumbnails Collection",
        description: "Koleksion i thumbnails profesionale për YouTube, social media dhe platforma të tjera, të dizajnuara me Adobe Photoshop.",
        tech: ["Adobe Photoshop", "Graphic Design", "YouTube"],
        github: "https://github.com/1anidsimnica-del/thumbnails-collection",
        image: "images/thumbnails.svg",
        demo: "#"
    },
    {
        title: "Video Edits",
        description: "Video editime profesionale dhe montazhe kreative për reklama, social media dhe prezantime biznesi.",
        tech: ["Adobe Premiere", "Video Editing", "Motion Graphics"],
        github: "https://github.com/1anidsimnica-del/video-edits",
        image: "images/video-edits.svg",
        demo: "#"
    },
    {
        title: "App Marketing Video",
        description: "Dizajn profesional i videove promocionale për aplikacione mobile, krijuar me Adobe Premiere.",
        tech: ["Adobe Premiere", "After Effects", "Video Design", "App Marketing"],
        github: "https://github.com/1anidsimnica-del/app-marketing-video",
        image: "images/app-marketing.svg",
        demo: "#"
    },
    {
        title: "Portofolio Website",
        description: "Kjo faqe portofoli profesionale ku ndodheni aktualisht, me dizajn unik vjollcë dhe ar.",
        tech: ["HTML", "CSS", "JS"],
        github: "https://github.com/1anidsimnica-del/portfolio",
        image: "images/portfolio.svg",
        demo: "#"
    },
    {
        title: "Music Lyrics Video",
        description: "Video kreative me tekste këngësh, efekte vizuale dhe animacione të dizajnuara me Adobe Premiere.",
        tech: ["Adobe Premiere", "After Effects", "Video Editing", "Motion Graphics"],
        github: "https://github.com/1anidsimnica-del/music-lyrics-video",
        image: "images/music-lyrics.svg",
        demo: "#"
    },
    {
        title: "Weather App",
        description: "Aplikacion që tregon motin aktual duke përdorur OpenWeatherMap API me dizajn modern.",
        tech: ["HTML", "CSS", "JS", "API"],
        github: "https://github.com/1anidsimnica-del/weather-app",
        image: "images/weather.svg",
        demo: "#"
    }
];

function loadProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = '';
    
    projects.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        const techTags = project.tech.map(t => `<span style="background:rgba(255, 215, 0, 0.2);color:var(--gold);padding:4px 12px;margin:3px;border-radius:20px;font-size:0.8rem;display:inline-block;border:1px solid rgba(255, 215, 0, 0.3);">${t}</span>`).join(' ');
        
        card.innerHTML = `
            <div style="height:200px;overflow:hidden;position:relative;">
                <img src="${project.image}" alt="${project.title}" style="width:100%;height:100%;object-fit:cover;transition:transform 0.3s;" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                <div style="position:absolute;top:10px;right:10px;background:rgba(45,27,105,0.8);color:var(--gold);padding:5px 10px;border-radius:15px;font-size:0.8rem;backdrop-filter:blur(5px);">
                    ${project.tech[0]}
                </div>
            </div>
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div style="margin:10px 0;">${techTags}</div>
                <a href="${project.github}" target="_blank" style="display:inline-flex;align-items:center;gap:5px;">→ Shiko në GitHub</a>
            </div>
        `;
        
        container.appendChild(card);
    });
}

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Faleminderit për mesazhin! Do të përgjigjem së shpejti.');
    this.reset();
});

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        if(this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add scroll animation
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

// Initialize
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'all 0.6s ease-out';
});

setTimeout(() => {
    loadProjects();
    window.dispatchEvent(new Event('scroll'));
}, 100);
