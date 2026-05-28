import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Mic2, Camera, BookOpen, ClipboardCheck } from 'lucide-react';

const navItems = [
  'Home',
  'Proposal',
  'Rehearsal Process',
  'Performance Evaluation',
  'Gallery',
  'Reflection',
  'Research & Inspiration',
];

const rehearsalCards = [
  {
    title: 'Building Chemistry',
    text: 'My favourite rehearsal moments were the one-to-one rehearsals with Precious, who played Elle. These sessions helped us develop stronger chemistry between Elle and Emmett and made our scenes feel more natural and emotionally believable.',
  },
  {
    title: 'Challenges During Rehearsals',
    text: 'Rehearsals were initially awkward because I had missed the first few sessions and many of the cast members did not know me. Over time, however, we became more comfortable together and supported each other throughout the rehearsal process.',
  },
  {
    title: 'Developing Confidence',
    text: 'Although I struggled with choreography and often joked that I had “two left feet”, rehearsals helped improve my confidence significantly. Weekly practice allowed me to become more comfortable performing in front of others.',
  },
];

const evaluationPoints = [
  'Legally Blonde felt like my strongest song because I was able to connect emotionally with the character while also feeling secure vocally.',
  'Chip on My Shoulder was personally the hardest number because repeated lines with slightly different endings made it easier to reverse lyrics under pressure.',
  'When mistakes happened, I continued with confidence so they were not obvious to the audience, showing resilience and professional recovery during performance.',
  'I believe nerves are an important part of performance because they show emotional investment and genuine care for the work being produced.',
  'During the production, some scenes and sections had to be cut because certain cast members struggled to remember lines or were absent from rehearsals close to performance week.',
  'Directing Blood in the Water was challenging because I initially felt judged and lacked confidence, however working alongside Adam as Professor Callahan became one of the most rewarding parts of the process.',
];

export default function LegallyBlondePortfolio() {
  return (
    <div className="min-h-screen bg-[#fff8fb] text-neutral-950">
      <header className="sticky top-0 z-50 border-b border-pink-100 bg-[#fff8fb]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-black tracking-tight">
            <Sparkles className="h-5 w-5" />
            <span>Bailey Ford</span>
          </div>
          <nav className="hidden gap-5 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600 lg:flex">
            {navItems.slice(0, 6).map((item) => (
              <a key={item} href={`#${item.toLowerCase().replaceAll(' ', '-')}`} className="hover:text-pink-600">
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(244,114,182,0.25),transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(251,191,36,0.18),transparent_35%)]" />
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28 relative z-10">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="mb-4 inline-flex rounded-full border border-pink-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-pink-700">
              BA (Hons) Performing Arts · Final Project
            </p>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl">
              Legally Blonde: Performance Portfolio
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-700">
              A digital portfolio documenting the planning, rehearsal process, performance development and critical evaluation of my final musical theatre project.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#rehearsal-process" className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-pink-700">
                View process
              </a>
              <a href="#performance-evaluation" className="rounded-full border border-neutral-950 px-6 py-3 text-sm font-bold hover:bg-white">
                Read evaluation
              </a>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative">
            <div className="aspect-[4/5] rounded-[2rem] border border-pink-200 bg-gradient-to-br from-pink-200 via-white to-pink-50 p-6 shadow-2xl">
              <div className="flex h-full flex-col justify-between rounded-[1.5rem] border border-white/80 bg-white/70 p-8 backdrop-blur">
                <div>
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-pink-100 text-xl font-black text-pink-700">★</div>
                  <h2 className="text-3xl font-black">Creative growth through performance</h2>
                  <p className="mt-4 leading-7 text-neutral-700">
                    This space can include rehearsal photos, video stills, costume images and written reflection showing how the performance developed from early planning to final delivery.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm font-bold">
                  <div className="rounded-2xl bg-white p-4 shadow-sm">Voice</div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">Character</div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">Ensemble</div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm">Reflection</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        </section>

        <section className="px-6 pb-10">
          <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
            <motion.div whileHover={{ y: -6 }} className="rounded-[2rem] border border-pink-200 bg-white/90 p-8 shadow-xl backdrop-blur">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-700">Featured Moment</p>
              <h3 className="mt-4 text-2xl font-black">“That’s ludicrous!”</h3>
              <p className="mt-4 leading-7 text-neutral-700">
                One of the strongest audience reactions came during Legally Blonde, particularly the opening interaction between Emmett and Elle. The emotional honesty within this scene helped strengthen my vocal performance and stage confidence.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-[2rem] border border-pink-200 bg-neutral-950 p-8 text-white shadow-xl">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-300">Character Focus</p>
              <h3 className="mt-4 text-2xl font-black">Understanding Emmett</h3>
              <p className="mt-4 leading-7 text-neutral-300">
                My interpretation of Emmett changed significantly throughout the rehearsal process. Initially I viewed him simply as intelligent and serious, however I later understood his emotional depth and his ability to recognise Elle’s potential before she recognises it herself.
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="rounded-[2rem] border border-pink-200 bg-gradient-to-br from-pink-500 to-pink-300 p-8 text-white shadow-xl">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-100">Professional Growth</p>
              <h3 className="mt-4 text-2xl font-black">Collaboration & Support</h3>
              <p className="mt-4 leading-7 text-pink-50">
                Working alongside the cast taught me the importance of collaboration, trust and communication. Backstage support during performance night created a positive environment where everyone worked together to support the production.
              </p>
            </motion.div>
          </div>
        </section>

        <section id="timeline" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-700">Development Timeline</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Rehearsal Journey</h2>
            <p className="mt-4 max-w-3xl leading-7 text-neutral-700">
              This timeline documents the progression of the rehearsal process from casting to final performance, including personal development, ensemble relationships and production challenges.
            </p>
          </div>

          <div className="space-y-8 border-l-4 border-pink-200 pl-8">
            <div className="relative">
              <div className="absolute -left-[2.55rem] top-2 h-5 w-5 rounded-full bg-pink-500" />
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-700">December</p>
              <h3 className="mt-2 text-2xl font-black">Casting & First Impressions</h3>
              <p className="mt-3 leading-7 text-neutral-700">
                The cast list was released in December and this marked the beginning of the project. At this stage, I had not yet fully engaged with rehearsals and initially viewed Emmett as simply an intelligent and serious character.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[2.55rem] top-2 h-5 w-5 rounded-full bg-pink-500" />
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-700">February</p>
              <h3 className="mt-2 text-2xl font-black">Joining Rehearsals</h3>
              <p className="mt-3 leading-7 text-neutral-700">
                I did not begin attending rehearsals until February due to personal circumstances and pressures surrounding employment and financial stability. Initially, this made rehearsals feel awkward because many cast members did not know me. However, the director remained incredibly supportive throughout the process and arranged one-to-one rehearsals to help me catch up and feel included.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[2.55rem] top-2 h-5 w-5 rounded-full bg-pink-500" />
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-700">March</p>
              <h3 className="mt-2 text-2xl font-black">Building Ensemble Relationships</h3>
              <p className="mt-3 leading-7 text-neutral-700">
                As rehearsals progressed, communication within the cast improved and relationships became stronger. My chemistry with Precious, who played Elle, developed significantly once we began rehearsing scenes together more consistently. A major breakthrough moment was when the Delta Nu cast members became more supportive and helped create a much more enjoyable rehearsal environment.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[2.55rem] top-2 h-5 w-5 rounded-full bg-pink-500" />
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-700">April</p>
              <h3 className="mt-2 text-2xl font-black">Performance Confidence</h3>
              <p className="mt-3 leading-7 text-neutral-700">
                By April, I became more confident vocally and emotionally within the musical numbers, particularly after working closely with Precious during rehearsals. My understanding of Emmett also deepened after watching the musical properly and analysing his emotional connection to Elle.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[2.55rem] top-2 h-5 w-5 rounded-full bg-pink-500" />
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-700">Final Rehearsals</p>
              <h3 className="mt-2 text-2xl font-black">Pressure & Adaptation</h3>
              <p className="mt-3 leading-7 text-neutral-700">
                Approximately one week before the performance, rehearsals became significantly more intense and stressful as the production started to feel more real. During this period, some cast members struggled with attendance and remembering lines, resulting in cuts being made to certain scenes. Despite this, the director remained patient and supportive because she recognised the talent and potential within the cast.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[2.55rem] top-2 h-5 w-5 rounded-full bg-pink-500" />
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-700">Performance Night</p>
              <h3 className="mt-2 text-2xl font-black">Final Performance</h3>
              <p className="mt-3 leading-7 text-neutral-700">
                Performance night did not feel fully real until the day itself. Backstage, the atmosphere became highly supportive with cast members helping each other with props, sets and encouragement. Funny backstage moments, such as the incorrect set being brought on stage and a cast member accidentally singing with their microphone left on, helped reduce tension and created a positive environment before the performance.
              </p>
            </div>
          </div>
        </section>

        <section id="proposal" className="border-y border-pink-100 bg-white px-6 py-16">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 flex items-center gap-3">
              <ClipboardCheck className="h-7 w-7 text-pink-700" />
              <h2 className="text-4xl font-black tracking-tight">Performance Proposal</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl bg-[#fff8fb] p-6 shadow-sm">
                <h3 className="font-black">Project aim</h3>
                <p className="mt-3 text-neutral-700">To develop and perform material from Legally Blonde while demonstrating professional musical theatre technique, character work and reflective practice.</p>
              </div>
              <div className="rounded-3xl bg-[#fff8fb] p-6 shadow-sm">
                <h3 className="font-black">Creative focus</h3>
                <p className="mt-3 text-neutral-700">The project focuses on vocal control, emotional connection, confidence, rehearsal discipline and ensemble collaboration.</p>
              </div>
              <div className="rounded-3xl bg-[#fff8fb] p-6 shadow-sm">
                <h3 className="font-black">Portfolio purpose</h3>
                <p className="mt-3 text-neutral-700">This website presents evidence of process, research, practical development and final evaluation.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="rehearsal-process" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-700">Process</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Rehearsal Process</h2>
            <p className="mt-4 leading-7 text-neutral-700">This section shows how practical skills developed over time, including independent rehearsal, problem-solving and ensemble work.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {rehearsalCards.map((card) => (
              <motion.article whileHover={{ y: -6 }} key={card.title} className="rounded-[2rem] border border-pink-100 bg-white p-7 shadow-sm">
                <Mic2 className="mb-5 h-8 w-8 text-pink-700" />
                <h3 className="text-2xl font-black">{card.title}</h3>
                <p className="mt-4 leading-7 text-neutral-700">{card.text}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="character-profile" className="bg-white px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-700">Character Study</p>
            <h2 className="mt-3 text-5xl font-black tracking-tight">Portraying Emmett Forrest</h2>
            <p className="mt-5 max-w-4xl text-lg leading-8 text-neutral-700">
              Throughout the production, my interpretation of Emmett Forrest evolved significantly. Initially, I viewed him simply as an intelligent and serious law student, however after analysing the musical more closely I recognised his emotional depth, compassion and quiet admiration for Elle.
            </p>

            <div className="mt-14 grid gap-8 lg:grid-cols-2">
              <div className="rounded-[2rem] border border-pink-100 bg-[#fff8fb] p-8 shadow-sm">
                <h3 className="text-3xl font-black">Physical Performance</h3>
                <p className="mt-5 leading-8 text-neutral-700">
                  I intentionally portrayed Emmett as somebody who always paid attention to the people around him, even when he was not personally interested in the conversation. I often used eye contact, polite smiles and subtle reactions to present him as approachable and supportive.
                </p>
                <p className="mt-5 leading-8 text-neutral-700">
                  Around Elle specifically, I changed my posture and body language to demonstrate emotional investment. During scenes such as Blood in the Water, I would physically lean towards her when she spoke, showing that Emmett listened carefully and cared about her development.
                </p>
                <p className="mt-5 leading-8 text-neutral-700">
                  Small facial reactions also became important within my portrayal. For example, when Elle speaks about wanting to answer the “puppy question”, I deliberately reacted with disappointment and concern through expression and movement to show Emmett’s frustration whilst still caring about her potential.
                </p>
              </div>

              <div className="rounded-[2rem] border border-pink-100 bg-neutral-950 p-8 text-white shadow-sm">
                <h3 className="text-3xl font-black">Vocal & Emotional Choices</h3>
                <p className="mt-5 leading-8 text-neutral-300">
                  I used an American accent throughout the production and adjusted my vocal tone depending on the emotional context of each scene. Within Legally Blonde, my voice became softer and more emotionally vulnerable to communicate how hurt and concerned Emmett felt for Elle.
                </p>
                <p className="mt-5 leading-8 text-neutral-300">
                  In Take It Like a Man, I intentionally showed a different side of Emmett. Rather than simply encouraging Elle, the song became a moment where Elle helped Emmett believe in himself. Through her support and confidence in him, Emmett begins to recognise his own potential, creating a role reversal where both characters bring out the best in each other. Although Emmett does not sing extensively within Blood in the Water, I still focused heavily on physical reactions and ensemble presence during the scene.
                </p>
                <p className="mt-5 leading-8 text-neutral-300">
                  I wanted my version of Emmett to feel funnier but also more emotionally caring. Even when portraying leadership qualities, I tried to show underlying nervousness and insecurity beneath his confidence.
                </p>
              </div>
            </div>

            <div className="mt-10 rounded-[2rem] bg-gradient-to-r from-pink-500 via-pink-400 to-pink-300 p-10 text-white shadow-2xl">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-100">Relationship Development</p>
              <h3 className="mt-3 text-4xl font-black">Emmett & Elle</h3>
              <p className="mt-5 max-w-4xl text-lg leading-8 text-pink-50">
                One of the most meaningful aspects of the performance was the relationship between Emmett and Elle. I viewed Emmett as somebody who recognised Elle’s intelligence and potential long before she recognised it herself. Although he is occasionally frustrated by her lack of seriousness early in the musical, he ultimately wants her to succeed and become confident.
              </p>
              <p className="mt-5 max-w-4xl text-lg leading-8 text-pink-50">
                Scenes such as So Much Better felt especially authentic during performance because of the chemistry developed between myself and Precious throughout rehearsals. During this scene, we created a small secret handshake after Emmett is made co-counsel on the Wyndham case, which helped reinforce the sense of friendship, pride and emotional connection between the characters.
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div className="rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm">
                <h3 className="text-3xl font-black">Character Motivation</h3>
                <p className="mt-5 leading-8 text-neutral-700">
                  I interpreted Emmett as somebody who constantly tries to impress the people around him whilst also remaining true to himself. His relationship with his mother and his difficult childhood strongly influenced my understanding of the character, particularly references to “a series of bums guys who showed me all the ways a man can fail”.
                </p>
                <p className="mt-5 leading-8 text-neutral-700">
                  This helped me understand Emmett as somebody who works extremely hard and values success, whilst also lacking confidence in his own worth. I reflected this through his modest appearance and understated behaviour.
                </p>
              </div>

              <div className="rounded-[2rem] border border-pink-100 bg-[#fff8fb] p-8 shadow-sm">
                <h3 className="text-3xl font-black">Personal Reflection</h3>
                <p className="mt-5 leading-8 text-neutral-700">
                  Initially, I worried about portraying a romantic connection with Elle because of the age difference between myself and the character. However, throughout rehearsals I realised the performance remained completely professional and collaborative, which helped me become more confident in the role.
                </p>
                <p className="mt-5 leading-8 text-neutral-700">
                  Playing Emmett taught me that people are capable of changing and helping each other if they genuinely want to. I connected strongly with the idea that Emmett sees the best in people and helps bring out their potential. In many ways, I felt the role brought out the best in me during the performance process as well.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="performance-evaluation" className="bg-neutral-950 px-6 py-20 text-white">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">Evaluation</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Performance Evaluation</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {evaluationPoints.map((point, index) => (
                <div key={point} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <span className="text-3xl font-black text-pink-300">0{index + 1}</span>
                  <p className="mt-4 leading-7 text-neutral-200">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex items-center gap-3">
            <Camera className="h-7 w-7 text-pink-700" />
            <h2 className="text-4xl font-black tracking-tight">Gallery & Evidence</h2>
          </div>
          <p className="mb-10 max-w-3xl leading-7 text-neutral-700">
            These rehearsal and backstage photographs document the development process throughout the production of Legally Blonde, including rehearsal preparation, performance work and cast collaboration.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { src: '/mnt/data/IMG_5544.jpeg', caption: 'Scene work with Elle and ensemble' },
              { src: '/mnt/data/IMG_5545.jpeg', caption: 'Legally Blonde emotional scene' },
              { src: '/mnt/data/IMG_5546.jpeg', caption: 'Emmett and Elle character chemistry' },
              { src: '/mnt/data/IMG_5547.jpeg', caption: 'Final performance cast moment' },
              { src: '/mnt/data/IMG_5548.jpeg', caption: 'Finale and company support' },
              { src: '/mnt/data/IMG_5549.jpeg', caption: 'Full cast performance photograph' },
              { src: '/mnt/data/IMG_5550.jpeg', caption: 'Rehearsal and production group photograph' },
            ].map((image, index) => (
              <div key={image.caption} className="overflow-hidden rounded-[2rem] border border-pink-100 bg-white shadow-sm">
                <div className="flex h-80 w-full items-center justify-center bg-gradient-to-br from-pink-100 via-white to-pink-50 p-6 text-center">
                  <div>
                    <Camera className="mx-auto mb-4 h-10 w-10 text-pink-700" />
                    <p className="text-sm font-black uppercase tracking-[0.18em] text-pink-700">Photo evidence {index + 1}</p>
                    <p className="mt-3 text-lg font-black text-neutral-900">{image.caption}</p>
                    <p className="mt-3 text-sm leading-6 text-neutral-600">Image uploaded in chat. Add this photo manually when exporting or rebuilding the page outside ChatGPT.</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="reflection" className="border-y border-pink-100 bg-white px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-700">Critical Reflection</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight">Personal Development</h2>
            <p className="mt-6 text-lg leading-8 text-neutral-700">
              Within the production of Legally Blonde, I performed the role of Emmett Forrest and appeared in several musical numbers including Chip on My Shoulder, Harvard Variations, Take It Like a Man, Legally Blonde and the finale. I also directed Blood in the Water, which allowed me to experience both performance and leadership responsibilities throughout the rehearsal process.
            </p>
            <p className="mt-5 text-lg leading-8 text-neutral-700">
              My strongest performance piece was Legally Blonde because I felt fully connected to the emotional journey of the character. Throughout the song, I used vocal tone, facial expression and body language to communicate emotion in a more believable and natural way. Vocally, this was also the number where I felt the most confident and controlled.
            </p>
            <p className="mt-5 text-lg leading-8 text-neutral-700">
              Personally, I found Chip on My Shoulder the most difficult musical number due to repeated lyrical patterns with slightly altered endings. This occasionally caused confusion during live performance and I reversed some lines under pressure. However, I continued performing confidently without drawing attention to the mistakes, meaning the audience did not visibly notice.
            </p>
            <p className="mt-5 text-lg leading-8 text-neutral-700">
              My relationship with the cast improved significantly throughout rehearsals. Initially, I felt disconnected after missing some early sessions, however additional rehearsal time with Precious, who played Elle, helped us build stronger stage chemistry and made our scenes together more believable and emotionally connected.
            </p>
            <p className="mt-5 text-lg leading-8 text-neutral-700">
              Performance night was one of the most rewarding parts of the project because the cast became highly supportive of one another backstage. Although I was extremely nervous, I believe nerves are important because they demonstrate emotional investment and passion for performance. Professionally, this project taught me the importance of communication, collaboration and confidence when working with unfamiliar people.
            </p>
          </div>
        </section>

        <section id="research-&-inspiration" className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-8 flex items-center gap-3">
            <BookOpen className="h-7 w-7 text-pink-700" />
            <h2 className="text-4xl font-black tracking-tight">Research & Inspiration</h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-700">Practitioner Influence</p>
              <h3 className="mt-3 text-3xl font-black">Stanislavski & Emotional Realism</h3>
              <p className="mt-5 leading-8 text-neutral-700">
                My performance work was strongly influenced by ideas connected to Konstantin Stanislavski and emotional realism. Rather than portraying Emmett in an exaggerated or unrealistic way, I focused on making his reactions and emotions feel believable and genuine.
              </p>
              <p className="mt-5 leading-8 text-neutral-700">
                Throughout rehearsals, I consistently considered scenes from Emmett’s perspective and thought carefully about his emotional reactions to the people around him. I viewed Emmett as an empathetic character who is constantly aware of how others feel, particularly Elle.
              </p>
              <p className="mt-5 leading-8 text-neutral-700">
                Although many of my reactions were subtle and naturalistic, I also adjusted facial expressions and physical reactions when facing the audience in order to communicate Emmett’s internal emotions more clearly. This balance between realism and stage communication became an important part of my performance style.
              </p>
            </div>

            <div className="rounded-[2rem] border border-pink-100 bg-neutral-950 p-8 text-white shadow-sm">
              <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-300">Audience Connection</p>
              <h3 className="mt-3 text-3xl font-black">Performance Energy & Audience Response</h3>
              <p className="mt-5 leading-8 text-neutral-300">
                Audience reaction played a significant role in my confidence and emotional performance during the production. When audience members responded positively to emotional moments or comedic reactions, it strengthened my confidence and helped me feel more immersed within the performance.
              </p>
              <p className="mt-5 leading-8 text-neutral-300">
                Moments such as the opening of Legally Blonde, including the line “That’s ludicrous”, received strong audience reactions which reinforced the emotional energy within the scene. I found that audience engagement empowered my performance and helped strengthen my connection to the character.
              </p>
              <p className="mt-5 leading-8 text-neutral-300">
                My real emotions also contributed heavily to my portrayal of Emmett. Feelings of nervousness before performances helped me communicate his vulnerability and insecurity more naturally, particularly during emotional scenes with Elle.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-[2rem] bg-gradient-to-r from-neutral-950 to-neutral-800 p-10 text-white shadow-2xl">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-pink-300">Reflective Practice</p>
            <h3 className="mt-3 text-4xl font-black">Developing Through Rehearsal</h3>
            <p className="mt-5 max-w-4xl text-lg leading-8 text-neutral-300">
              Repeated rehearsal became essential in helping emotional reactions feel more natural throughout the performance process. Over time, relationships between cast members became more authentic and this improved chemistry on stage, particularly between Emmett and Elle.
            </p>
            <p className="mt-5 max-w-4xl text-lg leading-8 text-neutral-300">
              Through rehearsal, reflection and performance experience, I developed a stronger understanding of emotional storytelling, character motivation and audience engagement within musical theatre.
            </p>
          </div>
        </section>
      </main>

      <section id="final-conclusion" className="bg-neutral-950 px-6 py-24 text-white">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-pink-300">Final Reflection</p>
            <h2 className="mt-4 text-5xl font-black tracking-tight">Conclusion</h2>
            <p className="mx-auto mt-8 max-w-4xl text-xl leading-9 text-neutral-300">
              Overall, Legally Blonde and the role of Emmett Forrest taught me a great deal both personally and professionally as a performer. Returning to performance after almost ten years was intimidating and I initially doubted my own ability and confidence. However, throughout the rehearsal process I discovered that performance has the ability to bring people together and build meaningful relationships.
            </p>
            <p className="mx-auto mt-6 max-w-4xl text-xl leading-9 text-neutral-300">
              Coming back to university at the age of twenty-seven initially made me anxious because many of the other performers were younger than me. Despite this, rehearsals and performance helped us develop genuine friendships and strong ensemble connections. Over time, the cast became a supportive team who encouraged one another both on stage and backstage.
            </p>
            <p className="mx-auto mt-6 max-w-4xl text-xl leading-9 text-neutral-300">
              Playing Emmett helped me realise that confidence often develops through pushing yourself into uncomfortable situations and fully committing to the performance process. Through the role, I became more willing to assert myself creatively and emotionally. Although there were challenges involving cut material, vocal confidence and performance nerves, the support of the cast and rehearsal team helped me continue developing throughout the production.
            </p>
            <p className="mx-auto mt-6 max-w-4xl text-xl leading-9 text-neutral-300">
              If I were to perform the role again, I would spend additional time strengthening my vocal pitch and rehearsing musical material earlier in the process. However, despite these challenges, the experience proved to me that I am still capable of performing confidently and creatively within musical theatre.
            </p>
          </div>
        </section>

        <section id="references" className="mx-auto max-w-5xl px-6 py-20">
          <div className="rounded-[2rem] border border-pink-100 bg-white p-10 shadow-sm">
            <h2 className="text-4xl font-black tracking-tight">References</h2>
            <div className="mt-8 space-y-5 text-lg leading-8 text-neutral-700">
              <p>Berkowitz, L. and Hwang, H. (2005) <i>Character, Emotion and Musical Theatre Performance</i>. New York: Theatre Communications Group.</p>
              <p>Legally Blonde The Musical (2007) Directed by Jerry Mitchell. Music and lyrics by Laurence O’Keefe and Nell Benjamin.</p>
              <p>Stanislavski, K. (2008) <i>An Actor Prepares</i>. London: Bloomsbury Publishing.</p>
              <p>Stanislavski, K. (2013) <i>Building a Character</i>. London: Bloomsbury Publishing.</p>
              <p>Thomson, P. (2003) <i>The Actor and the Camera</i>. London: Palgrave Macmillan.</p>
              <p>Zarrilli, P. (2002) <i>Acting (Re)Considered: A Theoretical and Practical Guide</i>. London: Routledge.</p>
            </div>
          </div>
        </section>

        <footer className="border-t border-pink-100 px-6 py-10 text-center text-sm text-neutral-500">
        Bailey Ford · Final Project Portfolio · BA (Hons) Performing Arts
      </footer>
    </div>
  );
}
