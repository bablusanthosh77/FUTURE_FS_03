/* --------------------------------------------------
   FITVERSE GYM - MAIN APP CODE
   -------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // --------------------------------------------------
    // NAVIGATION & HEADER SCROLL EFFECT
    // --------------------------------------------------
    const mainHeader = document.querySelector('.main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky class
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }

        // Active link on scroll
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // --------------------------------------------------
    // MOBILE NAVIGATION (HAMBURGER)
    // --------------------------------------------------
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('open');
            // Toggle hamburger icon animation
            const bars = hamburgerBtn.querySelectorAll('.bar');
            if (hamburgerBtn.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu when links are clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('open');
                const bars = hamburgerBtn.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }

    // --------------------------------------------------
    // HERO STATISTICS ANIMATED COUNT
    // --------------------------------------------------
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateStats = () => {
        statNumbers.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const countTo = target;
            let current = 0;
            const duration = 2000; // 2 seconds
            const stepTime = Math.abs(Math.floor(duration / countTo));
            
            const timer = setInterval(() => {
                current += 1;
                stat.textContent = current;
                if (current >= countTo) {
                    stat.textContent = countTo;
                    clearInterval(timer);
                }
            }, stepTime);
        });
    };

    // Use intersection observer to start counter when section is in view
    const observerOptions = {
        threshold: 0.3
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const heroSection = document.getElementById('hero');
    if (heroSection) {
        statsObserver.observe(heroSection);
    }

    // --------------------------------------------------
    // ABOUT SECTION GALLERY SWITCHER
    // --------------------------------------------------
    window.changeShowcase = (imageSrc, caption) => {
        const mainImg = document.getElementById('aboutShowcaseImg');
        const mainCaption = document.querySelector('.showcase-caption');
        const thumbs = document.querySelectorAll('.showcase-thumbs .thumb');

        if (mainImg && mainCaption) {
            mainImg.src = imageSrc;
            mainCaption.textContent = caption;
        }

        thumbs.forEach(thumb => {
            thumb.classList.remove('active');
            if (thumb.textContent.includes(caption.split(' ')[0])) {
                thumb.classList.add('active');
            }
        });
    };

    // --------------------------------------------------
    // INTERACTIVE TABS MANAGER
    // --------------------------------------------------
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // --------------------------------------------------
    // 4. BMI CALCULATOR LOGIC
    // --------------------------------------------------
    const bmiForm = document.getElementById('bmiForm');
    const bmiResults = document.getElementById('bmiResults');

    if (bmiForm) {
        bmiForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const height = parseFloat(document.getElementById('bmiHeight').value) / 100;
            const weight = parseFloat(document.getElementById('bmiWeight').value);

            if (height > 0 && weight > 0) {
                const bmi = (weight / (height * height)).toFixed(1);
                
                // Show result content
                const placeholder = bmiResults.querySelector('.result-placeholder');
                const content = bmiResults.querySelector('.result-content');
                if (placeholder) placeholder.classList.add('hidden');
                if (content) content.classList.remove('hidden');

                // Update score
                const bmiValSpan = document.getElementById('bmiValue');
                bmiValSpan.textContent = bmi;

                // Status & Progress bar & Advice
                const statusText = document.getElementById('bmiStatusText');
                const progressFill = document.getElementById('bmiProgress');
                const workoutRec = document.getElementById('bmiWorkoutRec');
                const dietRec = document.getElementById('bmiDietRec');
                
                let status = '';
                let progressPercent = 0;
                let workouts = '';
                let diets = '';
                let statusColor = 'var(--primary)';

                if (bmi < 18.5) {
                    status = 'Underweight';
                    progressPercent = 15;
                    workouts = 'Hypertrophy focused lifting (3-4 days/week) with minimal high intensity cardio.';
                    diets = 'Caloric surplus (+300-500 kcal) rich in complex carbohydrates and high-quality protein (2g per kg bodyweight).';
                    statusColor = '#4cc9f0';
                } else if (bmi >= 18.5 && bmi <= 24.9) {
                    status = 'Normal Weight';
                    progressPercent = 45;
                    workouts = 'Balanced split routine: 3 days strength building, 2 days functional conditioning.';
                    diets = 'Caloric maintenance containing balanced macronutrients: 40% carbs, 30% protein, 30% healthy fats.';
                    statusColor = '#4ade80';
                } else if (bmi >= 25 && bmi <= 29.9) {
                    status = 'Overweight';
                    progressPercent = 75;
                    workouts = 'Metabolic resistance training circuits (4-5 days/week) mixed with LISS cardio.';
                    diets = 'Moderate caloric deficit (-300-450 kcal). Focus on fiber, greens, lean meats, and reduction of simple carbs.';
                    statusColor = '#ffd166';
                } else {
                    status = 'Obese';
                    progressPercent = 95;
                    workouts = 'Low-impact cardio (swimming, walking) combined with base resistance load work under coaching supervision.';
                    diets = 'Structured caloric deficit (-500 kcal). Eliminate processed foods, sugar, soda. Prioritize hydration and high-volume veggie meals.';
                }

                statusText.textContent = status;
                statusText.style.color = statusColor;
                progressFill.style.width = `${progressPercent}%`;
                workoutRec.textContent = workouts;
                dietRec.textContent = diets;
            }
        });
    }

    // --------------------------------------------------
    // 5. FITNESS PERSONALITY QUIZ LOGIC
    // --------------------------------------------------
    const quizForm = document.getElementById('quizForm');
    const quizSteps = document.querySelectorAll('.quiz-step');
    const nextBtns = document.querySelectorAll('.next-step');
    const prevBtns = document.querySelectorAll('.prev-step');
    const quizResults = document.getElementById('quizResults');

    // Multi-step navigation
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentStep = btn.closest('.quiz-step');
            const stepNum = parseInt(currentStep.getAttribute('data-step'), 10);
            
            // Basic selection validation
            const inputs = currentStep.querySelectorAll('input[type="radio"]');
            let isSelected = false;
            inputs.forEach(input => {
                if (input.checked) isSelected = true;
            });

            if (!isSelected && inputs.length > 0) {
                alert('Please select an option to proceed!');
                return;
            }

            currentStep.classList.remove('active');
            const nextStep = document.querySelector(`.quiz-step[data-step="${stepNum + 1}"]`);
            if (nextStep) nextStep.classList.add('active');
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentStep = btn.closest('.quiz-step');
            const stepNum = parseInt(currentStep.getAttribute('data-step'), 10);

            currentStep.classList.remove('active');
            const prevStep = document.querySelector(`.quiz-step[data-step="${stepNum - 1}"]`);
            if (prevStep) prevStep.classList.add('active');
        });
    });

    if (quizForm) {
        quizForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const goal = document.querySelector('input[name="quizGoal"]:checked').value;
            const exp = document.querySelector('input[name="quizExp"]:checked').value;
            const pref = document.querySelector('input[name="quizPref"]:checked').value;
            const days = document.querySelector('input[name="quizDays"]:checked').value;

            // Generate Results
            const placeholder = quizResults.querySelector('.result-placeholder');
            const content = quizResults.querySelector('.result-content');
            if (placeholder) placeholder.classList.add('hidden');
            if (content) content.classList.remove('hidden');

            const styleSpan = document.getElementById('profileStyle');
            const daysSpan = document.getElementById('profileDays');
            const membershipSpan = document.getElementById('profileMembership');
            const adviceText = document.getElementById('profileAdviceText');

            let style = '';
            let advice = '';
            let plan = '';

            // Mapping combinations
            if (goal === 'muscle') {
                style = exp === 'advanced' ? 'Elite Powerlifting / Split Block' : 'Progressive Strength Builder';
                advice = 'Focus heavily on barbell compound lifts (Squat, Bench, Deadlift). Aim for structured rest periods and consistent progressive overload. Work in the 5-10 repetition range.';
                plan = pref === 'coach' ? 'VIP Premium (Weekly Private Coaching)' : 'Standard Plan (All Equipment Access)';
            } else if (goal === 'fatloss') {
                style = 'High-Intensity Functional & Conditioning';
                advice = 'Leverage circuit training, barbell complexes, and kettlebell movements. Maintain a high heart rate during workouts and incorporate active recovery days.';
                plan = pref === 'group' ? 'Standard Plan (Unlimited Group Classes)' : 'VIP Premium (Diet + Gym Access)';
            } else if (goal === 'endurance') {
                style = 'Aerobic Engine & LISS/HIIT Cardio';
                advice = 'Mix interval sprints on treadmills with steady-state rowing or air-bike sessions. Focus on joint health, metabolic pacing, and deep recovery intervals.';
                plan = 'Standard Plan (24/7 Floor & Cardio Zone Access)';
            } else {
                style = 'Mind-Body Flex & Vinyasa';
                advice = 'Prioritize kinetic mobility, core stabilization, and flow transitions. Keep breathing patterns synchronized with body weights and functional stretches.';
                plan = 'Basic Plan (Standard Floor & Yoga Studio Access)';
            }

            styleSpan.textContent = style;
            daysSpan.textContent = `${days} Days / Week`;
            membershipSpan.textContent = plan;
            adviceText.textContent = advice;
        });
    }

    // --------------------------------------------------
    // 6. MEMBERSHIP COST CALCULATOR LOGIC
    // --------------------------------------------------
    const costForm = document.getElementById('costForm');
    const durationSelect = document.getElementById('durationSelect');
    const addCoach = document.getElementById('addCoach');
    const addDiet = document.getElementById('addDiet');
    const applyPromoBtn = document.getElementById('applyPromoBtn');
    const promoCodeInput = document.getElementById('promoCode');
    const promoFeedback = document.getElementById('promoFeedback');

    let appliedDiscount = 0; // percentage

    const calculateCost = () => {
        const duration = parseInt(durationSelect.value, 10);
        let monthlyRate = 2500;
        let baseSavingsText = '';

        if (duration === 3) {
            monthlyRate = 2200;
            baseSavingsText = 'Saving ₹900 over the 1 Month rate';
        } else if (duration === 6) {
            monthlyRate = 2000;
            baseSavingsText = 'Saving ₹3,000 over the 1 Month rate';
        } else if (duration === 12) {
            monthlyRate = 1500;
            baseSavingsText = 'Saving ₹12,000 over the 1 Month rate';
        } else {
            baseSavingsText = 'Switch to a yearly contract to save up to 40%';
        }

        const baseTotal = monthlyRate * duration;
        const coachTotal = addCoach.checked ? (3000 * duration) : 0;
        const dietTotal = addDiet.checked ? (1000 * duration) : 0;
        const rawTotal = baseTotal + coachTotal + dietTotal;
        const discountAmount = rawTotal * (appliedDiscount / 100);
        const finalTotal = rawTotal - discountAmount;

        // Render Invoice
        document.getElementById('invoiceBase').textContent = `₹${baseTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
        document.getElementById('invoiceCoach').textContent = `₹${coachTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
        document.getElementById('invoiceDiet').textContent = `₹${dietTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
        
        const invoicePromoLine = document.getElementById('invoicePromoLine');
        const invoicePromoAmount = document.getElementById('invoicePromoAmount');
        if (appliedDiscount > 0) {
            invoicePromoLine.style.display = 'flex';
            invoicePromoAmount.textContent = `-₹${discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
        } else {
            invoicePromoLine.style.display = 'none';
        }

        document.getElementById('invoiceTotal').textContent = `₹${finalTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
        document.getElementById('savingsBadge').querySelector('span').textContent = baseSavingsText;
    };

    if (costForm) {
        durationSelect.addEventListener('change', calculateCost);
        addCoach.addEventListener('change', calculateCost);
        addDiet.addEventListener('change', calculateCost);

        if (applyPromoBtn) {
            applyPromoBtn.addEventListener('click', () => {
                const code = promoCodeInput.value.trim().toUpperCase();
                if (code === 'FITVERSE10') {
                    appliedDiscount = 10;
                    promoFeedback.textContent = 'Discount applied! 10% off entire contract.';
                    promoFeedback.className = 'feedback-msg success';
                } else if (code === '') {
                    appliedDiscount = 0;
                    promoFeedback.textContent = '';
                } else {
                    appliedDiscount = 0;
                    promoFeedback.textContent = 'Invalid code. Try FITVERSE10';
                    promoFeedback.className = 'feedback-msg error';
                }
                calculateCost();
            });
        }

        // Initialize cost calculation
        calculateCost();
    }

    // --------------------------------------------------
    // 8. GOAL ACHIEVEMENT SIMULATOR LOGIC
    // --------------------------------------------------
    const goalForm = document.getElementById('goalForm');
    const goalResults = document.getElementById('goalResults');

    if (goalForm) {
        goalForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const current = parseFloat(document.getElementById('goalCurrent').value);
            const target = parseFloat(document.getElementById('goalTarget').value);
            const weeklyDays = parseInt(document.getElementById('goalDays').value, 10);

            if (current > 0 && target > 0) {
                const weightDiff = Math.abs(current - target);
                
                // Estimate rate based on workouts per week
                let weeklyLossRate = 0.4; // base rate
                if (weeklyDays >= 3 && weeklyDays <= 4) weeklyLossRate = 0.6;
                else if (weeklyDays >= 5) weeklyLossRate = 0.85;

                // Adjust rate if gaining (bulking)
                const isGaining = target > current;
                let durationWeeks = 0;
                let rateText = '';

                if (isGaining) {
                    // Bulking rate is slower (muscle building)
                    const muscleWeeklyRate = 0.25; // standard clean bulk pace
                    durationWeeks = Math.ceil(weightDiff / muscleWeeklyRate);
                    rateText = `+${muscleWeeklyRate} kg (Clean Lean Bulk)`;
                } else {
                    durationWeeks = Math.ceil(weightDiff / weeklyLossRate);
                    rateText = `-${weeklyLossRate.toFixed(2)} kg (Fat Loss Focus)`;
                }

                // Show content
                const placeholder = goalResults.querySelector('.result-placeholder');
                const content = goalResults.querySelector('.result-content');
                if (placeholder) placeholder.classList.add('hidden');
                if (content) content.classList.remove('hidden');

                // Render metrics
                document.getElementById('timelineWeeks').textContent = `${durationWeeks} Weeks`;
                document.getElementById('timelineRate').textContent = rateText;

                // Milestone list calculation
                const m1Span = document.getElementById('milestoneM1');
                const m2Span = document.getElementById('milestoneM2');
                const targetSpan = document.getElementById('milestoneTarget');

                if (isGaining) {
                    m1Span.textContent = `${(current + 1).toFixed(1)} kg`;
                    m2Span.textContent = `${(current + 2).toFixed(1)} kg`;
                } else {
                    m1Span.textContent = `${(current - (weeklyLossRate * 4)).toFixed(1)} kg`;
                    m2Span.textContent = `${(current - (weeklyLossRate * 8)).toFixed(1)} kg`;
                }
                targetSpan.textContent = `${target} kg`;
            }
        });
    }

    // --------------------------------------------------
    // 9. & 10. TRAINER BOOKING SYSTEM LOGIC
    // --------------------------------------------------
    const bookingModal = document.getElementById('bookingModal');
    const closeBooking = document.getElementById('closeBooking');
    const trainerSelect = document.getElementById('bookTrainer');
    const trainerBookingForm = document.getElementById('trainerBookingForm');
    const bookingConfirmationCard = document.getElementById('bookingConfirmationCard');

    // Open booking modal from cards
    const bookBtns = document.querySelectorAll('.book-trainer-btn');
    bookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const trainerName = btn.getAttribute('data-trainer');
            if (trainerSelect) {
                trainerSelect.value = trainerName;
            }
            if (bookingModal) {
                bookingModal.classList.add('open');
                // reset card state
                trainerBookingForm.classList.remove('hidden');
                bookingConfirmationCard.classList.add('hidden');
            }
        });
    });

    if (closeBooking) {
        closeBooking.addEventListener('click', () => {
            bookingModal.classList.remove('open');
        });
    }

    // Close modal on outer clicks
    window.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('open');
        }
    });

    if (trainerBookingForm) {
        trainerBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const clientName = document.getElementById('bookName').value;
            const trainerName = document.getElementById('bookTrainer').value;
            const bookDateVal = document.getElementById('bookDate').value;
            const bookTimeVal = document.getElementById('bookTime').value;

            // Form confirmation details
            document.getElementById('confirmClientName').textContent = clientName;
            document.getElementById('confirmTrainerName').textContent = trainerName;
            
            // Format Date
            const dateObj = new Date(bookDateVal);
            const formattedDate = isNaN(dateObj.getTime()) ? bookDateVal : dateObj.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric'});
            document.getElementById('confirmDate').textContent = formattedDate;
            document.getElementById('confirmTime').textContent = bookTimeVal;

            // Animate transition inside modal
            trainerBookingForm.classList.add('hidden');
            bookingConfirmationCard.classList.remove('hidden');
        });
    }

    // --------------------------------------------------
    // 11. FREE TRIAL REGISTRATION
    // --------------------------------------------------
    const freeTrialForm = document.getElementById('freeTrialForm');
    const trialPassCard = document.getElementById('trialPassCard');

    if (freeTrialForm) {
        freeTrialForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const clientName = document.getElementById('trialName').value;
            
            // Generate Random Pass ID
            const randomDigits = Math.floor(10000 + Math.random() * 90000);
            const passId = `FV-${randomDigits}-26`;

            // Calculate Expiry Date (7 days from today)
            const today = new Date();
            today.setDate(today.getDate() + 7);
            const expiryStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric'});

            // Hide placeholder & Show generated card
            const placeholder = trialPassCard.querySelector('.pass-placeholder');
            const generatedPass = trialPassCard.querySelector('.generated-pass');
            if (placeholder) placeholder.classList.add('hidden');
            if (generatedPass) generatedPass.classList.remove('hidden');

            document.getElementById('passMemberName').textContent = clientName;
            document.getElementById('passID').textContent = passId;
            document.getElementById('passExpiry').textContent = expiryStr;
        });
    }

    // --------------------------------------------------
    // 12. CHALLENGE ARENA LEADERBOARD
    // --------------------------------------------------
    const leaderboardList = document.getElementById('leaderboardList');
    
    const monthlyLeaderboard = [
        { rank: 1, name: 'David M.', points: '2,450 XP' },
        { rank: 2, name: 'Sarah Jenkins', points: '2,200 XP' },
        { rank: 3, name: 'Christian Davis', points: '1,950 XP' },
        { rank: 4, name: 'Aria M.', points: '1,800 XP' },
        { rank: 5, name: 'Alex K.', points: '1,650 XP' }
    ];

    const allTimeLeaderboard = [
        { rank: 1, name: 'Marcus S. (Coach)', points: '24,800 XP' },
        { rank: 2, name: 'David M.', points: '18,200 XP' },
        { rank: 3, name: 'Christian Davis', points: '15,600 XP' },
        { rank: 4, name: 'Jessica V.', points: '14,400 XP' },
        { rank: 5, name: 'Sarah Jenkins', points: '12,900 XP' }
    ];

    const renderLeaderboard = (data) => {
        if (!leaderboardList) return;
        leaderboardList.innerHTML = '';
        data.forEach(item => {
            const li = document.createElement('li');
            li.className = 'leaderboard-item';
            li.innerHTML = `
                <div class="lead-profile">
                    <span class="lead-rank">${item.rank}</span>
                    <span class="lead-name">${item.name}</span>
                </div>
                <span class="lead-points">${item.points}</span>
            `;
            leaderboardList.appendChild(li);
        });
    };

    window.switchLeaderboard = (type) => {
        const tabs = document.querySelectorAll('.lead-tab');
        tabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.getAttribute('onclick').includes(type)) {
                tab.classList.add('active');
            }
        });

        if (type === 'monthly') {
            renderLeaderboard(monthlyLeaderboard);
        } else {
            renderLeaderboard(allTimeLeaderboard);
        }
    };

    // Render initial leaderboard state
    renderLeaderboard(monthlyLeaderboard);

    // --------------------------------------------------
    // 14. GYM CROWD HEATMAP
    // --------------------------------------------------
    const heatmapDaySelect = document.getElementById('heatmapDay');
    const heatmapChart = document.getElementById('heatmapChart');

    // Occupancy charts data
    const crowdData = {
        monday: [
            { time: '6 AM', percent: 85, state: 'peak' },
            { time: '9 AM', percent: 45, state: 'moderate' },
            { time: '12 PM', percent: 30, state: 'base' },
            { time: '3 PM', percent: 55, state: 'moderate' },
            { time: '6 PM', percent: 95, state: 'peak' },
            { time: '9 PM', percent: 60, state: 'moderate' }
        ],
        wednesday: [
            { time: '6 AM', percent: 75, state: 'moderate' },
            { time: '9 AM', percent: 40, state: 'base' },
            { time: '12 PM', percent: 35, state: 'base' },
            { time: '3 PM', percent: 50, state: 'moderate' },
            { time: '6 PM', percent: 80, state: 'peak' },
            { time: '9 PM', percent: 45, state: 'moderate' }
        ],
        saturday: [
            { time: '6 AM', percent: 25, state: 'base' },
            { time: '9 AM', percent: 70, state: 'moderate' },
            { time: '12 PM', percent: 85, state: 'peak' },
            { time: '3 PM', percent: 65, state: 'moderate' },
            { time: '6 PM', percent: 40, state: 'base' },
            { time: '9 PM', percent: 15, state: 'base' }
        ]
    };

    const renderHeatmap = (day) => {
        if (!heatmapChart) return;
        heatmapChart.innerHTML = '';
        const data = crowdData[day] || crowdData.monday;
        
        data.forEach(item => {
            const barWrapper = document.createElement('div');
            barWrapper.className = 'heatmap-bar-wrapper';
            
            const bar = document.createElement('div');
            bar.className = `heatmap-bar ${item.state}`;
            bar.style.height = `${item.percent}%`;
            bar.setAttribute('data-val', item.percent);
            
            const timeLabel = document.createElement('span');
            timeLabel.className = 'heatmap-time';
            timeLabel.textContent = item.time;
            
            barWrapper.appendChild(bar);
            barWrapper.appendChild(timeLabel);
            heatmapChart.appendChild(barWrapper);
        });
    };

    if (heatmapDaySelect) {
        heatmapDaySelect.addEventListener('change', (e) => {
            renderHeatmap(e.target.value);
        });
        
        // Initial render
        renderHeatmap('monday');
    }

    // --------------------------------------------------
    // 15. EQUIPMENT AVAILABILITY DASHBOARD
    // --------------------------------------------------
    const equipmentList = document.getElementById('equipmentList');
    
    let equipmentData = [
        { name: 'Treadmills (LifeFitness)', total: 10, available: 6, status: 'available', icon: 'fa-person-running' },
        { name: 'Bench Presses (Hammer Strength)', total: 6, available: 1, status: 'busy', icon: 'fa-weight-hanging' },
        { name: 'Squat Racks (Eleiko Platforms)', total: 4, available: 3, status: 'available', icon: 'fa-dumbbell' },
        { name: 'Exercise Bikes (Keiser C3)', total: 8, available: 0, status: 'busy', icon: 'fa-bicycle' },
        { name: 'Cable Stations (Dual Pulley)', total: 6, available: 5, status: 'available', icon: 'fa-grip-lines-vertical' }
    ];

    const renderEquipment = () => {
        if (!equipmentList) return;
        equipmentList.innerHTML = '';
        
        equipmentData.forEach(eq => {
            const item = document.createElement('div');
            item.className = 'equipment-item';
            
            let statusText = 'AVAILABLE';
            let statusClass = 'available';
            if (eq.available === 0) {
                statusText = 'FULL';
                statusClass = 'busy';
            } else if (eq.available <= 2) {
                statusText = 'LIMITED';
                statusClass = 'busy';
            }

            item.innerHTML = `
                <div class="eq-info">
                    <i class="fa-solid ${eq.icon} eq-icon"></i>
                    <span class="eq-name">${eq.name}</span>
                </div>
                <div class="eq-indicator-box">
                    <span class="status-badge ${statusClass}">${statusText}</span>
                    <span class="eq-count">${eq.available} / ${eq.total} Left</span>
                </div>
            `;
            equipmentList.appendChild(item);
        });
    };

    // Simulated active live update interval
    setInterval(() => {
        equipmentData = equipmentData.map(eq => {
            // Randomly fluctuate availability counts
            let change = Math.random() > 0.5 ? 1 : -1;
            let nextAvailable = eq.available + change;
            if (nextAvailable < 0) nextAvailable = 0;
            if (nextAvailable > eq.total) nextAvailable = eq.total;
            return { ...eq, available: nextAvailable };
        });
        renderEquipment();
    }, 4000);

    // Initial render
    renderEquipment();

    // --------------------------------------------------
    // 16. TRANSFORMATION IMAGE SLIDER CONTROL
    // --------------------------------------------------
    const imageSlider = document.getElementById('imageSlider');
    const sliderForeground = document.getElementById('sliderForeground');
    const sliderHandle = document.getElementById('sliderHandle');

    if (imageSlider && sliderForeground && sliderHandle) {
        let isDragging = false;

        const moveSlider = (clientX) => {
            const rect = imageSlider.getBoundingClientRect();
            const x = clientX - rect.left;
            let percentage = (x / rect.width) * 100;
            
            if (percentage < 0) percentage = 0;
            if (percentage > 100) percentage = 100;

            sliderForeground.style.width = `${percentage}%`;
            sliderHandle.style.left = `${percentage}%`;
        };

        // Mouse Events
        sliderHandle.addEventListener('mousedown', () => { isDragging = true; });
        window.addEventListener('mouseup', () => { isDragging = false; });
        window.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            moveSlider(e.clientX);
        });

        // Touch Events
        sliderHandle.addEventListener('touchstart', () => { isDragging = true; });
        window.addEventListener('touchend', () => { isDragging = false; });
        window.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            moveSlider(e.touches[0].clientX);
        });
    }

    // --------------------------------------------------
    // 18. TESTIMONIALS SLIDER CAROUSEL
    // --------------------------------------------------
    const testimonialSlides = document.querySelectorAll('.testimonial-slide');
    const carouselDotsContainer = document.getElementById('carouselDots');
    let currentSlideIdx = 0;

    if (testimonialSlides.length > 0 && carouselDotsContainer) {
        // Generate dot elements
        testimonialSlides.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => {
                showSlide(idx);
            });
            carouselDotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.carousel-dot');

        const showSlide = (idx) => {
            testimonialSlides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            currentSlideIdx = idx;
            testimonialSlides[currentSlideIdx].classList.add('active');
            dots[currentSlideIdx].classList.add('active');
        };

        // Auto rotate slides
        setInterval(() => {
            let nextIdx = currentSlideIdx + 1;
            if (nextIdx >= testimonialSlides.length) nextIdx = 0;
            showSlide(nextIdx);
        }, 5000);
    }



    // --------------------------------------------------
    // 19. CONTACT FORM SUBMISSION
    // --------------------------------------------------
    const contactForm = document.getElementById('contactForm');
    const contactFeedback = document.getElementById('contactFormFeedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contactName').value;
            
            if (contactFeedback) {
                contactFeedback.textContent = `Thanks ${name}! Your message was sent successfully. Our team will contact you within 24 hours.`;
                contactFeedback.className = 'feedback-msg success';
            }

            contactForm.reset();
        });
    }

    // --------------------------------------------------
    // 22. NEWSLETTER FORM SUBMISSION
    // --------------------------------------------------
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterFeedback = document.getElementById('newsletterFeedback');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (newsletterFeedback) {
                newsletterFeedback.textContent = "Successfully subscribed! Welcome to the squad.";
                newsletterFeedback.className = "feedback-msg success";
            }
            newsletterForm.reset();
        });
    }

    // --------------------------------------------------
    // 20. LEAFLET DARK MAP INTEGRATION (DYNAMICALLY LOADED)
    // --------------------------------------------------
    const mapContainer = document.getElementById('leafletMap');
    
    const loadLeaflet = () => {
        return new Promise((resolve, reject) => {
            if (typeof L !== 'undefined') {
                resolve();
                return;
            }
            // Load stylesheet
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
            document.head.appendChild(link);

            // Load script
            const script = document.createElement('script');
            script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    };

    if (mapContainer) {
        loadLeaflet().then(() => {
            const gymCoords = [40.730610, -73.935242]; // NY area coordinates for demonstration
            const map = L.map('leafletMap', {
                center: gymCoords,
                zoom: 15,
                scrollWheelZoom: false
            });

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);

            // Custom red glowing marker
            const redIcon = L.divIcon({
                className: 'custom-leaflet-marker',
                html: '<div style="background-color: var(--primary); width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px var(--primary-glow);"></div>',
                iconSize: [14, 14],
                iconAnchor: [7, 7]
            });

            L.marker(gymCoords, { icon: redIcon })
                .addTo(map)
                .bindPopup('<strong style="color: #000; font-family: var(--font-heading);">FITVERSE GYM</strong><br/><span style="color: #555;">448 Core Iron Ave</span>')
                .openPopup();
        }).catch(err => {
            console.error("Leaflet map load failed or timed out. Site remains interactive.", err);
        });
    }

    // --------------------------------------------------
    // SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
    // --------------------------------------------------
    const reveals = document.querySelectorAll('.service-card, .why-item, .pricing-card, .trainer-card, .badge-card, .glass-card');
    
    reveals.forEach(el => {
        el.classList.add('reveal');
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    reveals.forEach(el => {
        revealObserver.observe(el);
    });
});
