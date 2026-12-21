const U = "https://livfit.today/wp-content/uploads";

export const logo = `${U}/2024/04/lf-logo2.png`;

export const images = {
  heroBg: `${U}/2026/02/hero2-2-1.jpeg`,
  nutritionist: `${U}/2024/05/nutritionist-dietitian-woman-writing-diet-plan-with-healthy-vegetables-fruits-healthcare-diet-concept-female-nutritionist-with-fruits-working-her-desk_120485-7909_11zon.png`,
  meals: `${U}/2024/04/women-preparing-healthy-meals-front-view_23-2149894882.jpg`,
  fitness: `${U}/2024/04/two-sporty-friends-strive-balance-their-healthy-eating-indulgent-desires_1187-369588.jpg`,
  pregnancy: `${U}/2024/05/side-view-pregnant-woman-drinking-water_23-2148302065.jpg`,
  kids: `${U}/2024/05/happy-children-girls-with-bread-cookies-playing-with-flour-laugh-kitchen_336744-410.jpg`,
  family: `${U}/2024/05/medium-shot-grandparents-grandkids_23-2148962464.jpg`,
  genetics: `${U}/2024/05/composite-image-happy-female-medical-team-against-medical-background-with-blue-dna-helix_1134-54839.jpg`,
  medical: `${U}/2024/05/Picture21.png`,
  sports: `${U}/2024/05/sports-drink-portrait-woman-with-protein-shake-bottle-health-wellness-energy-benefits-exercise-outdoor-hiking-person-with-smoothie-nutrition-diet-after-workout_590464-278092.jpg`,
};

export type Service = { name: string; image: string; href: string };

export const services: Service[] = [
  { name: "Family Nutrition", image: images.family, href: "https://livfit.today/family-nutrition/" },
  { name: "Fitness Nutrition", image: images.fitness, href: "https://livfit.today/fitness-nutrition/" },
  { name: "Genetics Nutrition", image: images.genetics, href: "https://livfit.today/genetic-nutrition/" },
  { name: "Pregnancy Nutrition", image: images.pregnancy, href: "https://livfit.today/pregnancy-nutrition/" },
  { name: "Medical Nutrition", image: images.medical, href: "https://livfit.today/medical-nutrition/" },
  { name: "Weight Management Nutrition", image: images.meals, href: "https://livfit.today/weight-management/" },
  { name: "Wellness Consultation", image: images.nutritionist, href: "https://livfit.today/wellness-consultation/" },
  { name: "Sports Nutrition", image: images.sports, href: "https://livfit.today/sports-nutrition/" },
  { name: "Kids Nutrition", image: images.kids, href: "https://livfit.today/kids-nutrition/" },
];

export type Review = { name: string; text: string };

export const reviews: Review[] = [
  {
    name: "Kumpa Ram Suthar",
    text: "I'm 22 and in spite of being 90kg I’m a hard core fast-food lover, It was becoming quite tough for me to stop eating my favorite foods. I tried so many remedies for losing weight naturally, but I failed. Then I started looking for online nutritionist consultation, and I met Dietician Rajshree from LivFit. She tailored some easy-to-do exercise and food diet without sacrificing my eating habits. And I can see the results.",
  },
  {
    name: "Bhumika Mathur",
    text: "My baby turned 1 this year! As much as I’m enjoying the motherhood, I was troubled by the weight that I gained post-pregnancy. I consulted Rajshree Sharma from Livfit. She assured me to put me on a diet that doesn’t make me feel tired and starve since I was yet feeding my baby. Weight loss diet doesn’t mean “starving” is what she says :-) Thankfully I’ve lost 10 kgs in 45 days. I’d love to recommend Rajshree !",
  },
  {
    name: "Puja Agrawat",
    text: "I’m a stress-eater which means I’m eating most of the times .. ha ha. My husband thought he would influence me however he got into being influenced by me instead and both of us ended up being super overweight. Reality stuck when we got our blood work done and the reports were shocking. Both of us needed to get on a weight loss diet immediately and take health into control. Rajshree is a life saver. She tailored some doable and easy diet plans for us which we religiously followed ( with some cheat days of course!!) Lose weight naturally was the mantra that Rajshree made us believe in. Thrilled that we’ve been able to lose 17 kgs in about 18 weeks. Thanks to Dietician Rajshree and team Livfit !!",
  },
  {
    name: "VISHNU Kumar Sharma",
    text: "I was looking for the best dietician in Bangalore who could help me with a good diet for thyroid issues. A friend of mine recomended Rajshree Sharma. Obviously she had tried Rajshree and very happy with the progress she was experiencing with her weight loss journey. Rajshree deisgned a meal chart specifically for me bearing in mind my allery issues along with thyroid. I'm extremely happy that my throid levels are under control. Thanks Rajshree for being of immense help, I'm surely going to recomnded you to many of my friends who can be healthy by joining you.",
  },
  {
    name: "Deepika Changlani",
    text: "I started gaining weight after I turned 45. During my visit to the gynecologist, I was informed that this was common during the menopause stage. Mood swings, hunger pangs, and heaviness left me worried and perplexed. Dietician Rajshree chalked out a customized weight loss diet chart along with guidance on daily exercise and other tips that helped me a lot. I’ve been able to lose weight, gain my energy levels back and feel lighter and younger! My mood swings have vanished! God bless you Rajshree!!",
  },
  {
    name: "Manju Patel",
    text: "I started looking for a diet plan for blood high pressure online when I often felt breathless numbness in my body and extremely tried ,I new something wasn't right with my eating habits. I come across Livefit and immediately booked an online nutritionists consultation Dietician Rajshree advised me to got my blood tests , as expected the reports were not normal. I was put on a low-carb diet intially which helped me lose weight and also addressed the high by issues now I am following a maintenance diet and feel healthy and fit.",
  },
  {
    name: "Nehal Pareekk",
    text: "They say Obesity is heriditary and runs in the family. I've managed to prove that as a myth after I consulted Livfit and Dietician Rajshree put me on the low carb diet. I lost 17 kgs just by controlling the level of carbs with the diet charts that were provided to me every week and the super motivation that I got from the team at Livfit. Thanks for your support.",
  },
  {
    name: "Dariya Suthar",
    text: "I was diagnosed for PCOD a couple of years ago. I've been on medication but little did I know that there was a specific diet for PCOD that could help me more than the medicines I've been popping. Thanks, Rajshree for helping me out with the best nutritional diet for PCOD.",
  },
];

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "Who is LivFit?",
    a: "LivFit is a leading nutritionist in Bangalore that focuses on providing personalised diets and nutrition plans to help individuals achieve their health and wellness goals.",
  },
  {
    q: "Who are the dietitians at LivFit?",
    a: "The dietitians at LivFit are highly qualified and experienced professionals, including Varsha Kalra, Bahareh Mansoorian, Dr. Manasa K Naik, Rajshree Sharma, Aditi Shukla, Raja Suganthi Kothia, Dr. Aashish Gupta.",
  },
  {
    q: "What services does LivFit offer?",
    a: "LivFit offers a range of services in Bangalore and Mumbai, including personalised diet consultations, diet plans for weight management, sports nutrition guidance, diet plans for specific health conditions like PCOS, and guidance on healthy living and food habits.",
  },
  {
    q: "How can I consult with a dietitian at LivFit?",
    a: "To consult with a dietitian at LivFit, you can book an appointment through our website or contact our clinic in Bangalore directly.",
  },
  {
    q: "What parameters should I consider while choosing a dietitian in Bangalore?",
    a: "When choosing a dietitian in Bangalore, it is important to consider factors such as their qualifications, experience, expertise in your specific health condition or goals, and client reviews or testimonials. Our dietitians are certified and professional, with years of experience up their sleeves.",
  },
  {
    q: "Can LivFit help with weight management?",
    a: "Yes, LivFit specialises in weight management and offers personalised diet plans to help individuals achieve their weight loss or weight gain goals in a healthy and sustainable manner.",
  },
  {
    q: "Are LivFit's diet plans restrictive?",
    a: "LivFit doesn’t believe in restrictive diets. We focus on creating balanced and sustainable diet plans that suit individual preferences and lifestyles.",
  },
  {
    q: "Who is the best dietitian in Bangalore according to LivFit?",
    a: "LivFit has a team of highly qualified and experienced dietitians who are considered some of the best in Bangalore.",
  },
  {
    q: "What is the consultation fee at LivFit?",
    a: "The consultation fee at LivFit may vary depending on the dietitian you choose to consult with. For detailed information on fees, it is recommended to contact LivFit directly.",
  },
  {
    q: "Does LivFit provide nutrition plans for athletes or sports enthusiasts?",
    a: "Yes, LivFit has experienced sports nutritionists who can provide customised nutrition plans for athletes and sports enthusiasts to optimise their performance and achieve their fitness goals.",
  },
  {
    q: "Can a pregnancy nutritionist help with lactation and postpartum nutrition?",
    a: "Yes, a pregnancy nutritionist can also provide guidance on lactation and postpartum nutrition. They can help mothers make healthy food choices that support breastfeeding, replenish nutrient stores, and aid in postpartum recovery.",
  },
];

export type Post = { title: string; date: string; image: string; href: string };

export const posts: Post[] = [
  {
    title: "10 Early Morning Drinks for Weight Loss (with Recipes)",
    date: "May 7, 2024",
    image: `${U}/2024/05/2533d413-9424-4668-ba23-3f27bb6bf539-890x664.jpg`,
    href: "https://livfit.today/10-early-morning-drinks-for-weight-loss/",
  },
  {
    title: "Top 5 Low Cost Nutritious Foods in India You Can Get",
    date: "May 2, 2024",
    image: `${U}/2024/05/4c5f6933-4c53-424a-8457-a55aaa18a160-890x664.jpg`,
    href: "https://livfit.today/5-low-cost-nutritious-foods-in-india/",
  },
  {
    title: "Is Eating Puffed Rice Good For Weight Loss?",
    date: "April 16, 2024",
    image: `${U}/2025/04/unnamed-2.jpg`,
    href: "https://livfit.today/is-puffed-rice-good-for-weight-loss/",
  },
  {
    title: "Upma Calories – How Many Calories Are in 1 Cup of Upma?",
    date: "April 10, 2024",
    image: `${U}/2025/02/image-12.jpeg`,
    href: "https://livfit.today/calories-in-1-cup-of-upma/",
  },
];

export const navLinks = [
  { label: "Home", href: "#top" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Blogs", href: "#blog" },
  { label: "Contact Us", href: "#contact" },
];

export const phone = "+91 99720 35503";
export const phoneHref = "tel:+919972035503";
