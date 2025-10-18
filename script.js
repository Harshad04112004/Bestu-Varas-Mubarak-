 document.addEventListener('DOMContentLoaded', () => {
            const wishButton = document.getElementById('new-wish-button');
            const varasMessage = document.getElementById('varas-message');
            const iconAnimate = document.getElementById('icon-animate');

            const wishMessages = [
                "🎉 સાલ મુબારક! આ વર્ષે તમારી બધી ઈચ્છાઓ પૂર્ણ થાય અને જીવનમાં નવી ઊંચાઈઓ પ્રાપ્ત થાય.",
                "🪷 નવું વર્ષ તમારા માટે આરોગ્ય, ધન અને સકારાત્મકતા લાવે. નૂતન વર્ષાભિનંદન!",
                "💫 નવા સંકલ્પો, નવા લક્ષ્યો અને નવા ઉત્સાહ સાથે આ વર્ષની શરૂઆત કરો. શુભ નવા વર્ષ.",
                "😇 હેપી ન્યૂ યર! દરેક દિવસ નવી આશા અને નવી તક લઈને આવે. જય શ્રી કૃષ્ણ.",
                "🎊 તમારું અને તમારા પરિવારનું જીવન પ્રકાશ અને આનંદથી ભરેલું રહે. નવા વર્ષની ખૂબ ખૂબ શુભેચ્છાઓ.",
            ];
            
            // Function to generate a random wish
            function generateWish() {
                const randomIndex = Math.floor(Math.random() * wishMessages.length);
                varasMessage.textContent = wishMessages[randomIndex];
            }

            // Simple animation function (optional, just adds a quick visual kick)
            function quickIconShake() {
                iconAnimate.style.animation = 'none'; // Reset animation
                void iconAnimate.offsetWidth; // Trigger reflow
                iconAnimate.style.animation = 'bounceIcon 0.5s 1'; // Apply a quick bounce
                
                // Restore infinite animation after the quick bounce finishes
                setTimeout(() => {
                    iconAnimate.style.animation = 'bounceIcon 1s infinite alternate';
                }, 500);
            }

            // Event Listener for button click/tap
            wishButton.addEventListener('click', () => {
                generateWish();
                quickIconShake();
            });

            // Initial message display (ensures the original message is the first one)
            // No action needed since the HTML already has the initial message.
        });