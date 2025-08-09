/**
 * JUDGED Legal Application - JavaScript
 * Handles interactive functionality for arrest and bail information
 */

class JudgedApp {
    constructor() {
        this.activeTab = 'arrest';
        this.expandedCards = new Set(['arrest-start-1']);
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCurrentDate();
        this.initializeCards();
    }

    setupEventListeners() {
        // Tab switching
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // FAQ toggle functionality
        const faqHeaders = document.querySelectorAll('.faq-header');
        faqHeaders.forEach(header => {
            header.addEventListener('click', (e) => this.toggleFAQ(e.currentTarget));
        });

        // Share functionality
        const shareBtn = document.getElementById('shareBtn');
        if (shareBtn) {
            shareBtn.addEventListener('click', () => this.handleShare());
        }

        // Menu functionality
        const menuBtn = document.getElementById('menuBtn');
        if (menuBtn) {
            menuBtn.addEventListener('click', () => this.handleMenu());
        }

        // Help functionality
        const helpBtn = document.getElementById('helpBtn');
        if (helpBtn) {
            helpBtn.addEventListener('click', () => this.handleHelp());
        }

        // Back functionality
        const backBtn = document.querySelector('.back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => this.handleBack());
        }

        // Filter functionality
        const filterBtn = document.querySelector('.filter-btn');
        if (filterBtn) {
            filterBtn.addEventListener('click', () => this.handleFilter());
        }
    }

    switchTab(tabName) {
        if (!tabName || tabName === this.activeTab) return;
        
        this.activeTab = tabName;
        
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            }
        });

        // Update tab content
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        
        const activePane = document.getElementById(`${tabName}-tab`);
        if (activePane) {
            activePane.classList.add('active');
            this.animateTabChange();
        }
    }

    toggleFAQ(header) {
        const card = header.closest('.info-card');
        if (!card) return;

        const content = card.querySelector('.card-content');
        const chevron = header.querySelector('.chevron');
        const cardId = card.dataset.testid?.replace('card-info-', '');

        if (!content) return;

        const isExpanded = content.classList.contains('expanded');
        
        if (isExpanded) {
            // Collapse
            content.classList.remove('expanded');
            if (chevron) chevron.classList.remove('rotated');
            if (cardId) this.expandedCards.delete(cardId);
        } else {
            // Expand
            content.classList.add('expanded');
            if (chevron) chevron.classList.add('rotated');
            if (cardId) this.expandedCards.add(cardId);
        }

        // Animate the transition
        this.animateCardToggle(content, !isExpanded);
    }

    animateCardToggle(content, isExpanding) {
        if (isExpanding) {
            content.style.maxHeight = content.scrollHeight + 'px';
            setTimeout(() => {
                content.style.maxHeight = '500px';
            }, 300);
        } else {
            content.style.maxHeight = content.scrollHeight + 'px';
            setTimeout(() => {
                content.style.maxHeight = '0';
            }, 10);
        }
    }

    animateTabChange() {
        const activePane = document.querySelector('.tab-pane.active');
        if (activePane) {
            activePane.style.opacity = '0';
            activePane.style.transform = 'translateY(10px)';
            
            setTimeout(() => {
                activePane.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                activePane.style.opacity = '1';
                activePane.style.transform = 'translateY(0)';
            }, 50);
        }
    }

    async handleShare() {
        const shareData = {
            title: 'Arrest & Bail Information - JUDGED',
            text: 'Find crucial arrest & bail information to help your family member.',
            url: window.location.href
        };

        try {
            if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
                await navigator.share(shareData);
                this.showToast('Link shared successfully!');
            } else {
                // Fallback: Copy to clipboard
                await navigator.clipboard.writeText(window.location.href);
                this.showToast('Link copied to clipboard!');
            }
        } catch (error) {
            console.log('Error sharing:', error);
            this.showToast('Unable to share link');
        }
    }

    handleMenu() {
        this.showToast('Menu feature coming soon!');
        // Future: Implement menu drawer/modal
    }

    handleHelp() {
        // Navigate to how-it-works page
        this.showToast('Help: How It Works page');
        // Future: window.location.href = '/how-it-works';
    }

    handleBack() {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            this.showToast('No previous page');
        }
    }

    handleFilter() {
        this.showToast('Filter options coming soon!');
        // Future: Implement filtering functionality
    }

    initializeCards() {
        // Ensure the first arrest card is expanded by default
        const startCard = document.querySelector('[data-testid="card-info-arrest-start-1"]');
        if (startCard) {
            const content = startCard.querySelector('.card-content');
            if (content) {
                content.classList.add('expanded');
            }
        }

        // Initialize all chevrons
        document.querySelectorAll('.faq-header').forEach(header => {
            const chevron = header.querySelector('.chevron');
            const card = header.closest('.info-card');
            const content = card?.querySelector('.card-content');
            
            if (chevron && content?.classList.contains('expanded')) {
                chevron.classList.add('rotated');
            }
        });
    }

    updateCurrentDate() {
        const dateElement = document.getElementById('currentDate');
        if (dateElement) {
            const today = new Date();
            const formattedDate = today.toLocaleDateString('en-US', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            });
            dateElement.textContent = formattedDate;
        }
    }

    showToast(message) {
        // Simple toast notification
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #1f2937;
            color: white;
            padding: 12px 16px;
            border-radius: 8px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            z-index: 1000;
            font-size: 14px;
            opacity: 0;
            transform: translateY(-10px);
            transition: all 0.3s ease;
        `;

        document.body.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        }, 100);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    // Utility method to get current expanded cards
    getExpandedCards() {
        return Array.from(this.expandedCards);
    }

    // Utility method to set expanded cards
    setExpandedCards(cardIds) {
        this.expandedCards = new Set(cardIds);
        this.updateCardStates();
    }

    updateCardStates() {
        document.querySelectorAll('.info-card').forEach(card => {
            const cardId = card.dataset.testid?.replace('card-info-', '');
            const content = card.querySelector('.card-content');
            const chevron = card.querySelector('.chevron');
            
            if (cardId && content) {
                if (this.expandedCards.has(cardId)) {
                    content.classList.add('expanded');
                    if (chevron) chevron.classList.add('rotated');
                } else {
                    content.classList.remove('expanded');
                    if (chevron) chevron.classList.remove('rotated');
                }
            }
        });
    }
}

// Progressive Web App Support
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.judgedApp = new JudgedApp();
});

// Handle viewport changes for mobile
function handleViewportChange() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

window.addEventListener('resize', handleViewportChange);
window.addEventListener('orientationchange', handleViewportChange);
handleViewportChange();

// Keyboard accessibility
document.addEventListener('keydown', (e) => {
    // Handle Enter key for buttons
    if (e.key === 'Enter') {
        const focused = document.activeElement;
        if (focused && (focused.classList.contains('tab-btn') || focused.classList.contains('faq-header'))) {
            focused.click();
        }
    }
    
    // Handle Escape key to close expanded FAQ items
    if (e.key === 'Escape') {
        const expandedFAQs = document.querySelectorAll('.priority-faq .card-content.expanded');
        expandedFAQs.forEach(content => {
            const header = content.parentElement.querySelector('.faq-header');
            if (header) {
                window.judgedApp.toggleFAQ(header);
            }
        });
    }
});

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = JudgedApp;
}
