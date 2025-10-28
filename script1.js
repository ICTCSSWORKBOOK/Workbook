 



    

        function toggleTheme() {
            const body = document.body;
            const themeToggle = document.querySelector('.theme-toggle');
            
            if (body.getAttribute('data-theme') === 'dark') {
                body.setAttribute('data-theme', 'light');
                themeToggle.innerHTML = '☀️ Light Mode';
            } else {
                body.setAttribute('data-theme', 'dark');
                themeToggle.innerHTML = '🌙 Dark Mode';
            }
        }
        function openQuiz(fileName) {
            // Open your quiz file in a new tab/window
            window.open(fileName, '_blank', 'noopener,noreferrer');
        }

        function openActivity(lesson, activity) {
            // Define your activity file names here
            const activityFiles = {
                '1-1': 'ActivityL01.html',  // Replace with your actual file names
                '1-2': 'ActivityL1.html',
                '2-1': 'ActivityL02.html',
                '2-2': 'ActivityL2.html',
                '3-1': 'ActivityL3.html',
                '3-2': 'lo3-activity2.html'
            };
            
            const activityKey = `${lesson}-${activity}`;
            const fileName = activityFiles[activityKey];
            
            if (fileName) {
                // Open your activity file in a new tab/window
                window.open(fileName, '_blank', 'noopener,noreferrer');
            } else {
                alert('Activity file not found. Please check the file name configuration.');
            }
        }

        function openModule(moduleNum) {
            // Legacy function for backward compatibility
            openActivity(moduleNum, 1);
        }

        function backToDashboard() {
            document.getElementById('dashboard').style.display = 'block';
            document.getElementById('activity-section').classList.remove('active');
            document.getElementById('activities-section').classList.remove('active');
            document.getElementById('lessons-section').classList.remove('active');
            document.getElementById('lesson-content').classList.remove('active');
        }

        function backToActivities() {
            document.getElementById('activity-section').classList.remove('active');
            document.getElementById('activities-section').classList.add('active');
        }

        function showDashboard() {
            backToDashboard();
        }

        function openLessons() {
            document.getElementById('dashboard').style.display = 'none';
            document.getElementById('activities-section').classList.remove('active');
            document.getElementById('lesson-content').classList.remove('active');
            document.getElementById('lessons-section').classList.add('active');
        }

        function openLesson(lessonNum) {
            const lesson = lessonContent[lessonNum];
            if (lesson) {
                document.getElementById('lessons-section').classList.remove('active');
                document.getElementById('lesson-title').textContent = lesson.title;
                document.getElementById('lesson-content-area').innerHTML = lesson.content;
                document.getElementById('lesson-content').classList.add('active');
            }
        }

        function backToLessons() {
            document.getElementById('lesson-content').classList.remove('active');
            document.getElementById('lessons-section').classList.add('active');
        }

        function openActivities() {
            document.getElementById('dashboard').style.display = 'none';
            document.getElementById('activity-section').classList.remove('active');
            document.getElementById('lessons-section').classList.remove('active');
            document.getElementById('lesson-content').classList.remove('active');
            document.getElementById('activities-section').classList.add('active');
        }

        function openQuizzes() {
            document.getElementById('dashboard').style.display = 'none';
            document.getElementById('activities-section').classList.remove('active');
            document.getElementById('quiz-section').classList.add('active');
        };

       /* REPLACE your old toggleSidebar function with this new one */

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    const body = document.body;

    // Check screen width
    if (window.innerWidth <= 768) {
        // Mobile behavior: toggle the 'open' class for slide-in/out
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
        body.classList.toggle('sidebar-open'); // To prevent scrolling of main content
    } else {
        // Desktop behavior: toggle the 'collapsed' class
        sidebar.classList.toggle('collapsed');
        body.classList.toggle('sidebar-collapsed');
    }
}

        function loadQuestion() {
            const moduleQuestions = questions[currentModule];
            if (!moduleQuestions || currentQuestion > moduleQuestions.length) {
                showResults();
                return;
            }

            const question = moduleQuestions[currentQuestion - 1];
            
            document.getElementById('current-q').textContent = currentQuestion;
            document.getElementById('total-q').textContent = moduleQuestions.length;
            document.getElementById('question-text').textContent = question.text;
            
            const optionsGrid = document.getElementById('options-grid');
            optionsGrid.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.className = 'option-btn';
                button.textContent = `${String.fromCharCode(65 + index)}) ${option}`;
                button.onclick = () => selectAnswer(button, index === question.correct);
                optionsGrid.appendChild(button);
            });

            document.getElementById('feedback').classList.remove('show', 'correct', 'incorrect');
        }

        function selectAnswer(button, isCorrect) {
            const allButtons = document.querySelectorAll('.option-btn');
            const feedback = document.getElementById('feedback');
            const question = questions[currentModule][currentQuestion - 1];
            
            allButtons.forEach(btn => {
                btn.style.pointerEvents = 'none';
                if (btn === button) {
                    btn.classList.add(isCorrect ? 'correct' : 'incorrect');
                }
            });

            if (isCorrect) {
                score++;
                feedback.className = 'feedback show correct';
                feedback.innerHTML = `<strong>Correct!</strong> ${question.feedback}`;
            } else {
                feedback.className = 'feedback show incorrect';
                feedback.innerHTML = `<strong>Incorrect.</strong> ${question.feedback}`;
            }

            setTimeout(() => {
                currentQuestion++;
                loadQuestion();
            }, 2500);
        }

        function showResults() {
            const moduleQuestions = questions[currentModule];
            const percentage = Math.round((score / moduleQuestions.length) * 100);
            const [lesson, activity] = currentModule.split('-');
            
            const activityNames = {
                '1-1': 'LO1 Safety & Planning Quiz',
                '1-2': 'LO1 Tool Identification',
                '2-1': 'LO2 Hardware Configuration',
                '2-2': 'LO2 Software Setup',
                '3-1': 'LO3 System Testing',
                '3-2': 'LO3 Troubleshooting'
            };
            
            document.getElementById('question-text').textContent = `${activityNames[currentModule]} Complete!`;
            document.getElementById('options-grid').innerHTML = `
                <div style="text-align: center; padding: 20px;">
                    <div style="font-size: 3rem; margin-bottom: 10px;">🎉</div>
                    <h3>Great job!</h3>
                    <p>You scored ${score}/${moduleQuestions.length} (${percentage}%)</p>
                    <div style="margin: 20px 0;">
                        <button class="option-btn" onclick="backToActivities()" style="margin: 5px; background: var(--accent); color: white;">
                            Back to Activities
                        </button>
                        <button class="option-btn" onclick="backToDashboard()" style="margin: 5px; background: var(--secondary-bg); color: var(--text-primary);">
                            Return to Dashboard
                        </button>
                    </div>
                </div>
            `;
            
            document.getElementById('feedback').classList.remove('show');

            if (percentage >= 80) {
                setTimeout(() => {
                    const achievementsContainer = document.querySelector('.achievements');
                    if (achievementsContainer) {
                        const badge = document.createElement('div');
                        badge.className = 'badge';
                        badge.textContent = `🏆 ${activityNames[currentModule]} Master`;
                        achievementsContainer.appendChild(badge);
                    }
                }, 1000);
            }
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            showDashboard();
        });
        // Back to Top Button functionality
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Show/Hide Back to Top button based on scroll position
window.addEventListener('scroll', function() {
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});



    
(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'98a5f6d24642a9a2',t:'MTc1OTc2MjE1My4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();

function toggleAccordion(arrow) {
    const card = arrow.closest('.module-card');
    const dropdown = card.querySelector('.module-dropdown');

    // Close all other dropdowns
    document.querySelectorAll('.module-dropdown').forEach(dd => {
        if(dd !== dropdown) {
            dd.style.maxHeight = null;
        }
    });
    document.querySelectorAll('.dropdown-arrow').forEach(a => {
        if(a !== arrow) a.style.transform = 'rotate(0deg)';
    });

    // Toggle current dropdown with smooth slide
    if(dropdown.style.maxHeight){
        dropdown.style.maxHeight = null;
        arrow.style.transform = 'rotate(0deg)';
    } else {
        dropdown.style.maxHeight = dropdown.scrollHeight + "px";
        arrow.style.transform = 'rotate(180deg)';
    }
}

// Accordion effect
function toggleAccordion(arrow) {
    const card = arrow.closest('.module-card');
    const dropdown = card.querySelector('.module-dropdown');

    // Close others
    document.querySelectorAll('.module-dropdown').forEach(dd => {
        if(dd !== dropdown) dd.style.maxHeight = null;
    });
    document.querySelectorAll('.dropdown-arrow').forEach(a => {
        if(a !== arrow) a.style.transform = 'rotate(0deg)';
    });

    // Toggle selected
    if(dropdown.style.maxHeight){
        dropdown.style.maxHeight = null;
        arrow.style.transform = 'rotate(0deg)';
    } else {
        dropdown.style.maxHeight = dropdown.scrollHeight + "px";
        arrow.style.transform = 'rotate(180deg)';
    }
}
function backToLessons() {
    // Add a query or hash to indicate we want lessons active
    window.location.href = "proto.html?show=lessons";
}

window.addEventListener("DOMContentLoaded", () => {
    
    // Hide all sections first
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('activity-section').classList.remove('active');
    document.getElementById('activities-section').classList.remove('active');
    document.getElementById('lesson-content').classList.remove('active');
    document.getElementById('lessons-section').classList.remove('active');

    // Check URL parameters
    const params = new URLSearchParams(window.location.search);
    if (params.get("show") === "lessons") {
        // Show lessons section
        document.getElementById('lessons-section').classList.add('active');
    } else {
        // Default behavior (maybe show dashboard)
        document.getElementById('dashboard').style.display = 'block';
    }
});

function toggleDropdown(headerElement) {
            const parentNavItem = headerElement.closest('.has-dropdown');
            const dropdownContent = parentNavItem.querySelector('.dropdown-content');

            // Close other open dropdowns to avoid multiple open menus
            document.querySelectorAll('.nav-item.has-dropdown.open').forEach(openItem => {
                if (openItem !== parentNavItem) {
                    openItem.classList.remove('open');
                    openItem.querySelector('.dropdown-content').style.maxHeight = null;
                }
            });

            parentNavItem.classList.toggle('open');
            
            if (parentNavItem.classList.contains('open')) {
                // Set max-height to the scroll height to animate opening
                dropdownContent.style.maxHeight = dropdownContent.scrollHeight + "px";
            } else {
                // Set max-height to null to animate closing
                dropdownContent.style.maxHeight = null;
            }
        }

     
    // --- Progress Bar Logic ---
    window.addEventListener('scroll', updateProgressBar);
    function updateProgressBar() {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / scrollHeight) * 100;
        document.getElementById("progress-bar").style.width = scrolled + "%";
    }

    // --- Fade-in on Scroll Logic ---
    document.addEventListener("DOMContentLoaded", () => {
        const faders = document.querySelectorAll('.fade-in-section');
        const appearOptions = {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        };
        const appearOnScroll = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                }
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            });
        }, appearOptions);

        faders.forEach(fader => {
            appearOnScroll.observe(fader);
        });

        // --- Tooltip Popup Logic (for mobile click/tap) ---
        const allTooltips = document.querySelectorAll('.term-container');
        
        document.querySelectorAll('.tooltip-trigger').forEach(trigger => {
            // Use 'click' which works for both tap and mouse click
            trigger.addEventListener('click', function(e) {
                e.stopPropagation(); // Stop click from bubbling up to the document
                
                const parentContainer = this.closest('.term-container');
                // Check if this popup was already active
                const wasActive = parentContainer.classList.contains('popup-active');

                // First, close all other tooltips
                allTooltips.forEach(container => {
                    container.classList.remove('popup-active');
                });

                // If it wasn't already active, open it.
                // If it was active, the loop above already closed it.
                if (!wasActive) {
                    parentContainer.classList.add('popup-active');
                }
            });
        });

        // Add a global click listener to close popups when clicking anywhere else
        document.addEventListener('click', function() {
            allTooltips.forEach(container => {
                container.classList.remove('popup-active');
            });
        });
        // --- End of Tooltip Logic ---

    });




