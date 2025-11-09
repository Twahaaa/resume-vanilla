const Components = {
    renderSkills: function() {
        const container = $('#skillsContainer');
        container.empty();

        DATA.skills.forEach(skill => {
            const skillHTML = `
                <div class="skill-item">
                    <div class="skill-bar">
                        <span style="font-weight: 500;">${skill.name}</span>
                        <span style="opacity: 0.7;">${skill.level}%</span>
                    </div>
                    <div class="skill-progress">
                        <div class="skill-fill" data-level="${skill.level}" style="width: 0%;"></div>
                    </div>
                </div>
            `;
            container.append(skillHTML);
        });

        setTimeout(() => {
            $('.skill-fill').each(function() {
                const level = $(this).data('level');
                $(this).css('width', level + '%');
            });
        }, 100);
    },

    renderProjects: function() {
        const container = $('#projectsContainer');
        container.empty();

        DATA.projects.forEach(project => {
            const techTags = project.technologies.map(tech => 
                `<span class="tech-tag">${tech}</span>`
            ).join('');

            const githubLink = project.github ? 
                `<a href="${project.github}" target="_blank" rel="noopener noreferrer" 
                   style="display: inline-flex; align-items: center; color: var(--primary); 
                   text-decoration: none; margin-top: 0.5rem; transition: opacity 0.3s;">
                    <img src="public/icons/github.svg" alt="GitHub" width="24" height="24" style="margin-right: 0.5rem;"> View on GitHub
                </a>` : '';

            const projectHTML = `
                <div class="project-item">
                    <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">${project.title}</h3>
                    <p style="opacity: 0.8; margin-bottom: 1rem;">${project.description}</p>
                    <div class="tech-tags">${techTags}</div>
                    ${githubLink}
                </div>
            `;
            container.append(projectHTML);
        });
    },

    renderBioData: function() {
        const container = $('#bioContainer');
        container.empty();

        DATA.bioData.forEach(bio => {
            const bioHTML = `
                <div class="bio-card fade-in-up">
                    <div class="card-icon" style="background-color: ${bio.color};">
                        <img src="${bio.icon}" alt="${bio.label}" width="24" height="24">
                    </div>
                    <div class="bio-label">${bio.label}</div>
                    <div class="bio-value">${bio.value}</div>
                    <div class="bio-card-details">
                        <p style="font-size: 0.85rem; opacity: 0.8;">${bio.details}</p>
                    </div>
                </div>
            `;
            container.append(bioHTML);
        });
    },

    renderContact: function() {
        const container = $('#contactContainer');
        container.empty();

        DATA.contactInfo.forEach(contact => {
            const contactHTML = `
                <a href="${contact.href}" target="_blank" rel="noopener noreferrer" class="contact-item">
                    <div class="contact-icon" style="background-color: ${contact.color};">
                        <img src="${contact.icon}" alt="${contact.label}" width="24" height="24">
                    </div>
                    <div class="contact-info">
                        <div class="contact-label">${contact.label}</div>
                        <div class="contact-value">${contact.value}</div>
                    </div>
                </a>
            `;
            container.append(contactHTML);
        });
    },

    init: function() {
        this.renderSkills();
        this.renderProjects();
        this.renderBioData();
        this.renderContact();
    }
};
