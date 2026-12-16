export type BlogText = string | (string | { text: string; href: string })[];
export type BlogBlock =
  | { type: "paragraph"; text: BlogText }
  | { type: "heading"; text: string; bold?: boolean }
  | { type: "orderedList"; items: BlogText[] }
  | { type: "image"; src: string; alt: string; caption: string; width: number; height: number };

export type BlogEntry = {
  id: string;
  date: string;
  title: string;
  slug: string;
  excerpt: string;
  content: BlogBlock[];
};

export const blogAuthor = "hitaesh77";
export const sampleContent = false;

export const blogEntries: BlogEntry[] = [
{
  "id": "e4a7c91",
  "date": "2026-12-16",
  "title": "i think ai agents are going to run our lives",
  "slug": "i-think-ai-agents-are-going-to-run-our-lives",
  "excerpt": "My thoughts on personal AI agents, proactive assistants, and bringing AI into our everyday routines.",
  "content": [
    {
      "type": "paragraph",
      "text": "The thought of AI agents running our lives can induce a lot of emotions. It can induce fear. The idea of an entity that isn't even alive, sold to us by a big tech company, does sound scary. It can also induce hope. Maybe having something like AI help with daily tasks frees up your schedule so you can spend more time doing what you like."
    },
    {
      "type": "paragraph",
      "text": "I am unsure how I feel about it, but I wholeheartedly believe it will happen. Whether it is in the near future or the distant future, I think AI agents are going to fundamentally change how we go about our daily lives, and I have a lot of thoughts about this."
    },
    {
      "type": "heading",
      "text": "how we interact with ai",
      "bold": true
    },
    {
      "type": "paragraph",
      "text": "The value proposition of generative AI, in the form it was originally released to us, was limited. Something that can summarize and generate text is only so helpful. The insanely rapid development that has taken place over the last four years has pushed AI from an in-chat text helper to an agent that can write code, call tools, and automate daily tasks, all by typing a sentence."
    },
    {
      "type": "paragraph",
      "text": "However, I think part of what has made AI significantly more valuable has less to do with the intelligence of the underlying models and more to do with how we are able to interact with them."
    },
    {
      "type": "paragraph",
      "text": "The biggest example in the industry right now is software development. An AI agent that can write code directly in your codebase based on your instructions is significantly more helpful than a chatbox that gives you code to copy and paste."
    },
    {
      "type": "paragraph",
      "text": "Even if the underlying model was exactly the same in both scenarios, the value provided by the agent would be significantly greater."
    },
    {
      "type": "paragraph",
      "text": "If you are reading this, you are probably in the tech space, so this doesn't need much explaining. It's just intuitive at this point. What I find interesting, though, is how much of this advancement has been driven by engineering around the models themselves. Giving models access to tools, relevant context, and the environments in which we already operate has fundamentally changed their value proposition."
    },
    {
      "type": "paragraph",
      "text": "That being said, the software industry example only helps a subset of people in a very specific setting: their work."
    },
    {
      "type": "paragraph",
      "text": "I think the true value of AI agents becomes unlocked when we apply this same concept to our daily lives."
    },
    {
      "type": "paragraph",
      "text": "Most of us are starting to see the value of personal AI when we use ChatGPT to do something like recommend a good recipe based on the ingredients we have. But think about the number of steps involved in that interaction."
    },
    {
      "type": "paragraph",
      "text": "I have to realize that I need help, open ChatGPT, provide it with the relevant context, read its response, and then act upon that response myself."
    },
    {
      "type": "paragraph",
      "text": "That is still incredibly helpful, but I think there is a lot of room for improvement in how we interact with AI, regardless of how intelligent the models themselves get."
    },
    {
      "type": "heading",
      "text": "personal ai agents",
      "bold": true
    },
    {
      "type": "paragraph",
      "text": "The most prominent example I can think of right now is Meta Muse. It gives us an early look at what personal AI agents can look like, and in my opinion, it does so in an incredibly clean way."
    },
    {
      "type": "paragraph",
      "text": "Using the app feels effortless and similar to the traditional chatbot experience, but the value of its ability to connect to your apps and act on your behalf is difficult to fully comprehend."
    },
    {
      "type": "paragraph",
      "text": "You have your more obvious tasks, like connecting your email and calendar, keeping track of upcoming events, identifying emails you need to look at, drafting responses, and more. But when you start getting creative, you realize you could point an agent at a pair of sneakers you've been watching for a long time and really want to buy, and have it alert you when they go on sale."
    },
    {
      "type": "paragraph",
      "text": "It's a relatively trivial example, but think about how many little things like this we keep track of in our heads. Things we want to buy, emails we need to respond to, appointments we need to schedule, or things we need to remember to do in a couple of weeks."
    },
    {
      "type": "paragraph",
      "text": "Individually, these tasks don't take up a significant amount of our time. Collectively, though, they require a lot of our attention."
    },
    {
      "type": "paragraph",
      "text": "I think an interesting value proposition of personal AI is its ability to give us some of that attention back."
    },
    {
      "type": "paragraph",
      "text": "However, for the average person, the use cases of something like Meta Muse may not be completely clear. It can easily come off as just another chatbot like ChatGPT. The user still needs to understand what the agent is capable of and actively think about how they can use it."
    },
    {
      "type": "heading",
      "text": "meeting people where they are",
      "bold": true
    },
    {
      "type": "paragraph",
      "text": "That is why DoorDash's concept is one of my favorites."
    },
    {
      "type": "paragraph",
      "text": "DoorDash recently released a text bot in beta. It allows users to text the bot through iMessage or SMS and order directly from the platform that way."
    },
    {
      "type": "paragraph",
      "text": "For example, a user could type:"
    },
    {
      "type": "paragraph",
      "text": "Get me a nutritious Asian dinner for under $20."
    },
    {
      "type": "paragraph",
      "text": "The agent would be able to take that natural language request and handle the process of finding and ordering food accordingly."
    },
    {
      "type": "paragraph",
      "text": "What I especially like about this application is that it allows users to access this functionality through a medium they already use every day, like iMessage."
    },
    {
      "type": "paragraph",
      "text": "The user doesn't need to learn how to use an AI agent. They already know how to text someone."
    },
    {
      "type": "paragraph",
      "text": "I think there is something very interesting about that distinction. A lot of companies are trying to create new applications that people will integrate into their daily routines. DoorDash, in this example, is integrating itself into a routine that already exists."
    },
    {
      "type": "paragraph",
      "text": "We are seeing something very similar happening in the software industry. Companies are bringing agents and MCP integrations directly into developers' workspaces, whether that is their CLI or IDE. Developers don't have to fundamentally change how they work to make use of these technologies."
    },
    {
      "type": "paragraph",
      "text": "I think there is a huge opportunity to do the same for everyday consumers, and that some of the most valuable consumer AI applications may not even feel like AI applications."
    },
    {
      "type": "heading",
      "text": "from reactive to proactive",
      "bold": true
    },
    {
      "type": "paragraph",
      "text": "Something else I find interesting about personal AI agents is the possibility of making them proactive rather than reactive."
    },
    {
      "type": "paragraph",
      "text": "Most of our interactions with technology today are initiated by us. If I want to know how much money I've spent today, I open my banking app. If I want to know whether those sneakers are on sale, I check the retailer's website. If I want to see whether someone has responded to an important email, I check my inbox."
    },
    {
      "type": "paragraph",
      "text": "Even with something like ChatGPT, I have to initiate an interaction."
    },
    {
      "type": "paragraph",
      "text": "What if I didn't have to?"
    },
    {
      "type": "paragraph",
      "text": "I think there are three increasingly valuable ways in which we can interact with AI:"
    },
    {
      "type": "orderedList",
      "items": [
        "I ask AI for information, and it tells me what to do.",
        "I ask AI to do something, and it does it for me.",
        "AI has enough context about me and my intentions to know when something requires my attention, without me having to ask."
      ]
    },
    {
      "type": "paragraph",
      "text": "I think that third point is particularly interesting because it starts to resemble how a human personal assistant would operate."
    },
    {
      "type": "paragraph",
      "text": "Of course, there is a question of how much autonomy we are comfortable giving these systems. I am significantly more comfortable with an agent independently monitoring sneaker prices than I am with one independently making financial decisions on my behalf."
    },
    {
      "type": "paragraph",
      "text": "I don't necessarily think an AI agent needs to be able to make every decision for me to provide value, though. There is a lot of value in simply knowing when to bring something to my attention and giving me enough context to make a decision myself."
    },
    {
      "type": "paragraph",
      "text": "Figuring out when an agent should act, when it should ask, and when it should leave the user alone is an engineering and product problem that I find particularly interesting."
    },
    {
      "type": "heading",
      "text": "building balance",
      "bold": true
    },
    {
      "type": "paragraph",
      "text": "Following this philosophy, I am pursuing the creation of Balance for my senior design project."
    },
    {
      "type": "paragraph",
      "text": "Balance is a personal finance agent that users can access either through our iOS app or iMessage. It connects to users' bank accounts and helps them keep track of their spending more effortlessly."
    },
    {
      "type": "paragraph",
      "text": "For example, if a user has a daily budget of $20 and buys an $8 coffee, Balance could text them and let them know that they've already spent 40% of their daily budget."
    },
    {
      "type": "paragraph",
      "text": "The functionality itself is relatively simple. There are already plenty of budgeting applications that can tell you how much of your budget you have spent. However, I think the way that information is delivered to the user makes a significant difference."
    },
    {
      "type": "paragraph",
      "text": "With a traditional budgeting application, the user has to develop a habit of checking the app. And realistically, the people who would benefit the most from consistently checking a budgeting app might also be the people who struggle the most to develop that habit."
    },
    {
      "type": "paragraph",
      "text": "With Balance, the idea is that the user can go about their day normally, and when something relevant to their finances happens, Balance can bring it to their attention in a medium that they already use."
    },
    {
      "type": "paragraph",
      "text": "The user shouldn't have to constantly think about Balance for Balance to provide value."
    },
    {
      "type": "paragraph",
      "text": "I think that is a philosophy that extends far beyond personal finance, and one that I want to continue exploring. As much as I am interested in the development of increasingly intelligent AI models, I am equally interested in what we can engineer around them to make that intelligence genuinely useful to people in their everyday lives."
    }
  ]
},
{
  "id": "d9f4a21",
  "date": "2026-11-21",
  "title": "a deep dive into lingo’s architecture and vercel fluid compute",
  "slug": "a-deep-dive-into-lingo-architecture-and-vercel-fluid-compute",
  "excerpt": "How I designed Lingo's serverless architecture, handled large PDFs, and learned about Vercel Fluid compute.",
  "content": [
    {
      "type": "paragraph",
      "text": "I want to write a longer blog post today about how I architected and developed my most recent project, Lingo. I also want to talk about what I learned while working around the constraints of serverless compute, and how Vercel’s architecture allowed my backend to work. I spent some time reading about what Vercel is doing under the hood, and I found it super interesting, so I wanted to share that too."
    },
    {
      "type": "heading",
      "text": "context on the app and its architecture"
    },
    {
      "type": "paragraph",
      "text": ["I built ", {"text": "Lingo", "href": "https://language-media-prep-frontend.vercel.app/"}, " for ", {"text": "Purdue’s ECE 570", "href": "https://engineering.purdue.edu/ECE/Academics/Graduates/Undergraduates/UGO/CourseInfo/courseInfo?courseid=71&show=true&type=grad"}, ", where I was tasked with creating an AI-native app for a specific stakeholder. I reached out to my mentor from Vanguard, ", {"text": "Khanh Tran", "href": "https://www.linkedin.com/in/khanh-tran-544a34208/"}, ", who was learning Arabic and wanted a way to learn vocabulary before reading books or watching movies. The idea was that he could make flashcards for important words before immersing himself in the media, so he could spend more time actually reading or watching and less time pausing to look things up."]
    },
    {
      "type": "paragraph",
      "text": "Vercel has been my go-to for frontend hosting since I started building web apps. This portfolio and blog are hosted there too. I love how easy it is to get an app up and running, so I wanted to use Vercel for both Lingo’s Next.js frontend and FastAPI backend. I had never hosted a backend there before, though, so this was a new learning curve for me."
    },
    {
      "type": "paragraph",
      "text": "Unlike a traditional long-running server, a serverless backend runs on instances managed by the cloud provider. An instance may be reused, but a later request is not guaranteed to reach the same one. For Lingo, that meant:"
    },
    {
      "type": "orderedList",
      "items": [
        "I could not rely on keeping the app’s state in the backend’s memory between requests. Persistent data would need to live somewhere else.",
        ["Vercel Functions had a 4.5 MB request body limit, which was a problem for sending large PDFs to the backend. ", {"text": "Vercel Functions limits", "href": "https://vercel.com/docs/functions/limitations"}],
        "I capped each PDF upload at 4 MiB (about 4.19 MB) to leave room for the rest of the request, so I needed a way to handle books much larger than that."
      ]
    },
    {
      "type": "heading",
      "text": "personal background"
    },
    {
      "type": "paragraph",
      "text": "Before diving into Lingo, I want to share a little background on my experience designing serverless apps. You can skip this section if you are bored lol. My work at Vanguard helped me think through this project. I am not sure whether I can share the architecture of the app I built there, but I can talk about another design I made for possible future implementation, if my team actually wants it lol."
    },
    {
      "type": "paragraph",
      "text": "Over the summer at Vanguard, I built a serverless app to generate data for testing my team’s apps. I also designed a BAU automation bot that takes a CSV of compliance violations and creates draft Jira tickets for my team to review. This was one of my favorite architectures to design because the upload, processing, and progress checks could each run independently."
    },
    {
      "type": "image",
      "src": "/images/bau-automation.png",
      "alt": "Architecture diagram of the BAU automation bot, showing the frontend, upload and status Lambdas, S3, DynamoDB, and worker Lambda.",
      "caption": "BAU automation bot architecture",
      "width": 1322,
      "height": 402
    },
    {
      "type": "paragraph",
      "text": "An upload Lambda saves the CSV to S3 and records the batch in DynamoDB. The S3 upload triggers a worker Lambda, which checks for duplicates, generates ticket details, and puts draft tickets in Jira for review. A separate status Lambda reads from DynamoDB so the frontend can show progress while the worker runs."
    },
    {
      "type": "paragraph",
      "text": "That design gave me a concrete example of how to split up work in a serverless app and keep track of it between requests. When I started Lingo, I was working with a much smaller use case and wanted to see how much of that coordination I could handle in the browser."
    },
    {
      "type": "heading",
      "text": "designing lingo"
    },
    {
      "type": "paragraph",
      "text": "To start, I do not think serverless was necessarily the ideal fit for this app. Large book PDFs and movie subtitles can involve a lot of data and processing time, which were exactly the constraints I had to work around. A long-running process could hold state while it worked, although I would still need a way to get a large file to it in the first place. I have not worked extensively with that problem, but one approach I would explore is uploading the file to a document store like S3 and having the backend retrieve it."
    },
    {
      "type": "paragraph",
      "text": "That being said, Lingo was a class project, and I really wanted to stay on Vercel’s free tier. I also wanted a straightforward frontend and backend without adding a database or external storage. Those choices kept hosting simple, but they meant I had to get creative about getting large PDFs and subtitle files to FastAPI."
    },
    {
      "type": "heading",
      "text": "extracting text from pdfs"
    },
    {
      "type": "image",
      "src": "/images/lingo-pdf-chunking.png",
      "alt": "Diagram of PDF extraction, from splitting pages in the browser to extracting passages in FastAPI.",
      "caption": "Lingo’s PDF extraction flow",
      "width": 1372,
      "height": 297
    },
    {
      "type": "paragraph",
      "text": "I split the PDF in the browser by copying each page into its own smaller PDF. Each request sent one page, and the browser could have up to two page requests in flight at once. If a page was too large, the browser recorded it as a failure. FastAPI validated each request, extracted the text, and split it into passages before sending it back. The user could then choose which passages to practice with, and Lingo saved them in the browser’s localStorage. Since I was storing plain text, that was enough for my small, single-user app. Movie subtitles followed a similar flow."
    },
    {
      "type": "paragraph",
      "text": "In this design, the browser acts as the orchestrator. It keeps track of which pages have been processed and sends the next ones. One drawback is that refreshing or leaving the page interrupts extraction. A large PDF can also take several minutes to process, even with two page requests going at a time. I thought this was a reasonable tradeoff for the project: the browser could coordinate the work without another service, but the user had to keep the page open and wait for it to finish."
    },
    {
      "type": "heading",
      "text": "generating flashcards"
    },
    {
      "type": "image",
      "src": "/images/lingo-flashcard-generation.png",
      "alt": "Diagram of flashcard generation, from browser batches to concurrent passage calls and back.",
      "caption": "Lingo’s flashcard generation flow",
      "width": 1450,
      "height": 242
    },
    {
      "type": "paragraph",
      "text": "Once I had a way to extract text, the next challenge was generating hundreds of flashcards from the passages the user selected. Sending all those passages at once could run into the same request-size problem as the PDFs, so I sent them in batches. The frontend kept track of how it grouped the passages so it could match each flashcard back to the passage it came from. That mattered because I wanted the user to be able to connect a word back to the context they would see in their book or movie."
    },
    {
      "type": "paragraph",
      "text": "Each batch contained several passages, and we generated about three to five cards per passage on average. FastAPI sent concurrent requests to OpenAI for the passages in that batch, validated and combined the flashcards, and returned them to the frontend. The browser waited for that response before sending the next batch. Once all the batches were done, Lingo saved the cards to localStorage so the user could practice with them."
    },
    {
      "type": "heading",
      "text": "reflection and vercel’s fluid compute"
    },
    {
      "type": "paragraph",
      "text": [
        "I got curious about what Vercel was doing underneath my FastAPI app and started reading about Fluid compute. Vercel traces it back to React Server Components. The Next.js team wanted to stream parts of the UI to the browser as they became available. Vercel Functions ran on AWS Lambda, which didn’t support streaming responses at the time, so Vercel built a TCP connection between its Function Router and the Lambda instance to send back pieces of the response. That work became the foundation for Fluid compute. ",
        {
          "text": "How Vercel built Fluid compute",
          "href": "https://vercel.com/blog/fluid-how-we-built-serverless-servers"
        }
      ]
    },
    {
      "type": "image",
      "src": "/images/vercel-function-streaming.avif",
      "alt": "Vercel streaming architecture connects the function router and Lambda instances.",
      "caption": "Vercel’s original streaming architecture · source: Vercel",
      "width": 1920,
      "height": 666
    },
    {
      "type": "paragraph",
      "text": "This made me think back to what happens when Lingo generates flashcards. The browser sends a batch to my FastAPI backend, and the backend spends part of that request waiting for responses from OpenAI. I was curious what the serverless instance could do during that waiting time, especially if another request came in."
    },
    {
      "type": "paragraph",
      "text": ["That is where Fluid compute gets interesting to me. Vercel can run multiple incoming requests on the same function instance at the same time, instead of needing a separate instance for each request. So while one request is waiting on an external API, the instance can make progress on another. Vercel can use existing capacity before starting more instances, which can reduce cold starts and make better use of resources. ", {"text": "Vercel’s Fluid compute docs", "href": "https://vercel.com/docs/fluid-compute"}]
    },
    {
      "type": "paragraph",
      "text": "There are two different kinds of concurrency here, and it took me a moment to separate them. Inside one Lingo batch request, FastAPI makes several OpenAI calls concurrently. Fluid compute operates at a different level: it can let multiple incoming requests share an instance. Since Lingo sends its flashcard batches one at a time, that second kind would matter when separate requests overlap, such as requests from different users; it does not make one batch’s OpenAI calls concurrent by itself."
    },
    {
      "type": "image",
      "src": "/images/vercel-function-router.avif",
      "alt": "Vercel Function Router sends a second request to an instance while its first request is still in progress.",
      "caption": "Vercel’s Function Router · source: Vercel",
      "width": 1920,
      "height": 844
    },
    {
      "type": "heading",
      "text": "conclusion"
    },
    {
      "type": "paragraph",
      "text": "Looking back, this was probably not the most efficient architecture I could have chosen for processing large files. My priority was keeping hosting simple and inexpensive while still building something useful for Khanh, so I was willing to work around those constraints. For his use case, sending flashcard batches one at a time and keeping the page open were acceptable tradeoffs. Lingo does what I built it to do, and PDF parsing is still the biggest rough edge. If I turned it into a consumer app, I’d look at uploading large PDFs directly to something like S3 and processing them in the background. That way, users could leave the page and come back to their results. I’d also measure how long large files take to process and what they cost before deciding how much of the architecture to change."
    },
    {
      "type": "paragraph",
      "text": "I leaned on AI for implementation and to bounce around ideas. A lot of my work was figuring out which ideas fit the project and tweaking them until they worked for Khanh. I’m happy with what I learned, and I think I can use it on upcoming projects like Scent Radar, my fragrance price tracking platform."
    }
  ]
},
{
  "id": "c8e2b71",
  "date": "2026-11-16",
  "title": "thoughts on the social network",
  "slug": "thoughts-on-the-social-network",
  "excerpt": "Thoughts on The Social Network, how it portrays Mark Zuckerberg and Eduardo Saverin, and growth before monetization.",
  "content": [
    {
      "type": "paragraph",
      "text": "The Social Network is one of my favorite movies of all time. From a young age, I have been fascinated by tech, programming, and most of all, entrepreneurship. The Social Network brings all those aspects together in a medium that keeps your attention and is very entertaining to watch. I rewatched the movie today and wanted to talk about some of its stylistic elements and a few ideas I had about it."
    },
    {
      "type": "paragraph",
      "text": "The movie spends a long time characterizing Mark Zuckerberg (played by Jesse Eisenberg) as an “asshole”. He is seen as friendless, difficult to talk to, arrogant, and very interestingly, a bad friend to Eduardo Saverin (played by Andrew Garfield). I want to talk about how the creators of the movie characterized him this way, why I think they did a great job doing so, and how this reflects his real-life character."
    },
    {
      "type": "heading",
      "text": "how mark is portrayed"
    },
    {
      "type": "paragraph",
      "text": "To begin, Mark Zuckerberg is first seen as a horrible boyfriend who is openly arrogant and condescending to his girlfriend Erica at the beginning of the movie. She is seen being actively invested and interested in the things Mark has to say, while he spends the entire time talking down to her because she went to BU and did not know about final clubs. It is important to note that in real life, Mark was already dating his future wife, Priscilla Chan, around the time Facebook was created. Erica Albright, as portrayed in the film, was fictional, so this scene seems to have been included primarily for characterization and dramatization purposes."
    },
    {
      "type": "paragraph",
      "text": "Another major point of the movie was emphasizing how unpleasant Mark was to be around. He is seen to be isolated due to his creation of Facemash (the site he made to rank girls' pictures), and is seen to only have a few friends like Dustin Moskovitz and Eduardo Saverin. We know that in real life, Mark was part of the Alpha Epsilon Pi fraternity, and he had a long-term girlfriend whom he eventually married. This suggests that his social life was more normal than the movie portrayed."
    },
    {
      "type": "paragraph",
      "text": "This makes me question why the writers wanted to characterize Mark in this light. I have not done much research on this, but a quick Google search told me that Facebook was already facing controversy over data privacy around 2009/2010. This was around the time The Social Network was filmed and released, so maybe the writers chose to portray Mark in a more negative light due to public opinion at the time."
    },
    {
      "type": "paragraph",
      "text": "One thing I question about the movie is how close Mark and Eduardo actually were. From what I found online, Eduardo was a business partner who was eventually pushed out through share dilution, but it is less clear whether they were as close as the movie portrayed them. I believe the two were characterized this way to make Mark's betrayal feel more personal and portray him in a more negative light."
    },
    {
      "type": "heading",
      "text": "mark and eduardo"
    },
    {
      "type": "paragraph",
      "text": [
        "Another very interesting way the writers characterized Mark Zuckerberg was pointed out by ",
        {
          "text": "Arya Shukla",
          "href": "https://www.linkedin.com/in/arya-m-shukla/"
        },
        ", who I watched the movie with at the time of writing. In the scene right after Mark and Eduardo were hit on by two girls at the Bill Gates speech, the two are seen entering Mark’s dorm room. Eduardo grabs two beers, one for Mark and one for himself. When he goes to hand one to Mark, Mark is seen grabbing another beer for himself. This reflects how Eduardo thinks about both of them as a team, while Mark seems to only care about himself. For the remainder of their conversation in that scene, I noticed that Mark uses “I” when talking about Facebook, while Eduardo uses “we”, another subtle way the writers characterize Mark negatively."
      ]
    },
    {
      "type": "paragraph",
      "text": "Eduardo was characterized as having very positive qualities. He is seen as a caring friend toward Mark, someone who cares deeply about Facebook, and someone who says “Mark doesn’t care about money and he needs to be protected”. In fact, when Eduardo goes to Palo Alto to visit Mark at the new Facebook house, he says he quit his internship to ride subways 14 hours a day to get advertisers for Facebook. In real life, Eduardo reportedly did not quit his internship at Lehman Brothers, and he chose to stay in New York while the rest of the core team moved to Palo Alto. This suggests that his commitment to the company may not have been as strong as the movie portrayed, something the writers chose to leave out."
    },
    {
      "type": "paragraph",
      "text": "I also want to point out some details about privacy. Facebook has faced a lot of criticism over data privacy issues. As I mentioned earlier, I have a feeling that this may have influenced why Mark was shown in such a negative light when the movie came out in 2010. However, Eduardo, who was characterized as such a positive force in the movie, was also involved in pitching targeted advertising based on users' personal information. This is interesting because the movie presents Eduardo as the more responsible and sympathetic character, even though he was also interested in monetizing users' data."
    },
    {
      "type": "heading",
      "text": "growth before monetization"
    },
    {
      "type": "paragraph",
      "text": "I want to take some time to talk about the tension between Sean Parker and Eduardo Saverin. From some quick research, I learned that Sean Parker was reportedly involved in a drug-related incident, which is also dramatized in the movie. This helped reinforce his negative characterization. That being said, a big part of the movie was the difference between Eduardo’s business-minded perspective of wanting to monetize Facebook ASAP, while Zuckerberg and Parker wanted to keep it cool and see how far it could grow. In this specific instance of differing opinions, I agree with Sean Parker’s perspective of focusing on growth before monetization."
    },
    {
      "type": "paragraph",
      "text": "Those were some of my thoughts on the movie, its characterization of people, and some of the events it portrays. I have a lot more thoughts, but these are the ones that were the most fleshed out in my head at the time of writing. I love this movie, and I think it will always be fascinating to see how a company starts and grows. I hope to start my own one day, and I love watching content like this, even if it is not 100% accurate."
    }
  ]
},
{
  "id": "f3a8c62",
  "date": "2026-11-05",
  "title": "my engineering dilemma",
  "slug": "my-engineering-dilemma",
  "excerpt": "Finding my footing as an engineer in the age of AI, from robotics and RISC-V to the intuition behind system design.",
  "content": [
    {
      "type": "paragraph",
      "text": "One of the hottest topics in this space right now is what the software engineering landscape will look like as AI becomes more widely adopted. I want to discuss how I have been navigating this space, my own personal dilemma when it comes to learning and programming, and overall what I think it means to be a good engineer. I have a lot of thoughts on this, and they are somewhat jumbled in my head, so this is my attempt at formalizing what I am thinking."
    },
    {
      "type": "paragraph",
      "text": "To start, I want to be a good engineer. I have had a deep passion for engineering for as long as I can remember, and began getting involved in software specifically in middle school. However, I have noticed this phenomenon in myself where I feel as though I am overly dependent on AI, and I feel like I am not exercising the part of my brain that made me passionate about programming in the first place."
    },
    {
      "type": "heading",
      "text": "what i love about engineering"
    },
    {
      "type": "paragraph",
      "text": "I think the thing about engineering and programming I fell in love with is the problem solving aspect of it. When I think back to when I had the most fun coding, I think back to my high school robotics team, where I spent hours on end learning new algorithms, math, techniques, sensors, and more to try and get my robot to move as fast and accurately as possible."
    },
    {
      "type": "paragraph",
      "text": "I have a core internal log of all my major achievements in robotics:"
    },
    {
      "type": "orderedList",
      "items": [
        "When I first started using functions to organize my code better",
        "When I first started tracking robot movement based on integrated motor encoders instead of just letting the motors run for x amount of time",
        "When I first started using sensors like gyroscopes and laser distance sensors to get real world feedback about the robot's position",
        "When I first started using PIDs to have smoother velocity curves for the robot",
        "When I first started using absolute position instead of relative position, which made the accuracy of our robot's turns and straight line movement 10x better"
      ]
    },
    {
      "type": "paragraph",
      "text": [
        "Every one of these improvements came with hours of research, implementation, testing, and debugging, and the dopamine hit at the end of this process was always worth it. I became a much better programmer and problem solver through this tedious process. Much of my high school code can be found here: ",
        {
          "text": "my high school robotics code",
          "href": "https://github.com/hitaesh77/91f-VEX-Worlds-2021-2022"
        }
      ]
    },
    {
      "type": "paragraph",
      "text": [
        "Another example of when I loved engineering was last semester, when I took my computer architecture class and designed a dual-core RISC-V processor from scratch in SystemVerilog. As Claude was not as good at Verilog at the time, and it could not understand what I wanted or the flow of data between internal components of the processor very well, I spent a long time figuring it out myself with my partner ",
        {
          "text": "Sai Vura",
          "href": "https://www.linkedin.com/in/sai-vura/"
        },
        ". We spent hours in the lab designing, implementing, and testing the CPU until it performed how we wanted. Dealing with hazards, branching, atomicity, cache coherence, locks, and more really challenged my brain, and much like high school, the dopamine hit at the end of solving each of these problems was so worth the \"pain\" we went through. The code for the CPU and the RTL diagram can be found here: ",
        {
          "text": "the CPU code and RTL diagram",
          "href": "https://gitshare.me/repo/074b76e0-3e86-401f-93ad-befa37215b2a"
        },
        "."
      ]
    },
    {
      "type": "image",
      "src": "/images/risc-v-pipeline.png",
      "alt": "RISC-V RTL diagram showing the processor pipeline, hazard and forwarding units, instruction and data caches, memory controller, and RAM.",
      "caption": "the RISC-V pipeline, caches, and memory controller Sai and I designed",
      "width": 2968,
      "height": 2672
    },
    {
      "type": "heading",
      "text": "the core dilemma"
    },
    {
      "type": "paragraph",
      "text": "The dilemma I am facing right now is feeling more like an LLM prompter than a real engineer. What I liked about these past projects was the problem solving aspect of it, and feeling like I accomplished some major feat through trial and error. Nowadays, it is so easy to one shot a proper solution with an agent like Codex. For example, my LeetCode-to-portfolio syncing process seems like such an ingenious idea to me, but it was ChatGPT that offered separate solutions for me to choose from. I did not design the system myself. That bothers me a lot."
    },
    {
      "type": "paragraph",
      "text": [
        "That really started to make me question: Am I even a good engineer, and what does it mean to be a good engineer? Similar to my ",
        {
          "text": "previous post about math",
          "href": "/blog/what-does-it-mean-to-be-good-at-math"
        },
        ", I think a lot of good engineers gain a sort of engineering intuition that comes from years of experience and problem solving. But if all my solutions are coming from an LLM, isn't the LLM the true engineer? Aren't I just the vessel that phones a friend? Will I ever get that intuition to know what is good and what is bad in the world of software?"
      ]
    },
    {
      "type": "paragraph",
      "text": "I have done a lot of reflection on this, and I think being a good engineer boils down to gaining intuition in these four categories:"
    },
    {
      "type": "orderedList",
      "items": [
        "System design",
        "Logic design",
        "Code/syntax design",
        "Debugging skills"
      ]
    },
    {
      "type": "paragraph",
      "text": "I feel like these are different abstractions of software, and I want to discuss them in detail, starting from the bottom up."
    },
    {
      "type": "heading",
      "text": "code/syntax design"
    },
    {
      "type": "paragraph",
      "text": [
        "This one bothers me the most. I recently read Mitchell Hashimoto's (former CEO of HashiCorp) blog on his AI adoption journey: ",
        {
          "text": "my AI adoption journey",
          "href": "https://mitchellh.com/writing/my-ai-adoption-journey"
        },
        ". He discusses how when he first started using AI, his coding ability was so good that he was evaluating and correcting the AI and his prompts until it started coding like him. As a relative beginner in the space, I find this wild since I know that coding agents have 100x better coding skills than me."
      ]
    },
    {
      "type": "paragraph",
      "text": "At this point, I know that I cannot code as well as AI can. It has the knowledge of the entire internet at its fingertips, while I have to constantly look up how to raise exceptions in Python. The gap is significant, and at this point, I feel like my productivity would simply be stunted if I did not use agents to write code, whether it be in school or the workplace. And that is truly terrifying since it means I will never be as good a programmer as the greats of the past who built the internet we are using today. I will never be as good at coding as someone like Mitchell Hashimoto."
    },
    {
      "type": "paragraph",
      "text": "As I sit with this fact, I realize that if I can't be a good engineer at this level, that means I need to be a great engineer at other abstractions of the process."
    },
    {
      "type": "heading",
      "text": "logic design"
    },
    {
      "type": "paragraph",
      "text": "At this level, I think this is what LeetCode tests us on. It tests our ability to look at a fresh problem, understand the DSA behind an optimal solution, and design logic that will allow us to solve the problem efficiently and accurately. I do think this is more of a gray area, somewhere between the levels of syntax design and system design, but I find it equally as important."
    },
    {
      "type": "paragraph",
      "text": "When we write code, the logic of the code is what the developer should have in mind before touching a single key. When we outsource the coding to an agent, we start to lose control of the logic a little bit. Logic design definitely goes hand in hand with code/syntax, but I feel like we have more control over it."
    },
    {
      "type": "paragraph",
      "text": "For example, let's say we want to implement a caching mechanism for an API to reduce unnecessary database calls. We could just prompt an LLM to implement caching, and it would probably come up with a reasonable solution and write all the code for us. But an engineer with intuition and experience might think about the problem a little differently. They might first ask what data actually needs to be cached, when that cache should expire, how to handle stale data, and what should happen when the cache misses. They could then design the logic around these decisions, perhaps using a cache-aside pattern with a TTL, and have the agent implement that specific solution."
    },
    {
      "type": "paragraph",
      "text": "In both cases, the end result might be functionally identical, but I think there is a significant difference in how we got there. In the latter case, the design of the logic is more clearly present in the engineer's thinking process. The engineer is the one making decisions, while the agent is simply translating those decisions into code."
    },
    {
      "type": "paragraph",
      "text": "If I can't be the best coder around, I want to at least start getting better at designing the logic that the code should execute, and very explicitly prompting an agent to implement my thoughts. That way, the thinking is done by me, not the agent."
    },
    {
      "type": "paragraph",
      "text": "This abstraction is definitely a bit more convoluted and difficult to understand, but I am just putting my thoughts on paper. That leads me to the next abstraction."
    },
    {
      "type": "heading",
      "text": "system design"
    },
    {
      "type": "paragraph",
      "text": "This is my favorite abstraction of software engineering, and the one I want to become the best at. When I think back to the projects I mentioned earlier, part of the fun was definitely writing the code and debugging it, but most of it was researching new techniques and designing an optimal system. With the robot, slowly designing a closed loop system of sensor input, PID, motion algorithms, states, etc. was the most rewarding and enjoyable part of the challenge. With the RISC-V processor, designing the RTL diagram and how each component of the processor interacted with the others was the most enjoyable part of it."
    },
    {
      "type": "paragraph",
      "text": "Right now, I very much feel myself using AI to design systems. What database should be used? Do we need caching? How does security play into this? Where do we store documents? Can this be done serverless, or do we need a continuously running server? However, I also feel myself diving deeper into each design decision and asking more questions, because I genuinely enjoy learning about this and want to know more. This is where I feel the most like an engineer, and this is where I want to improve the most. If I can't be the best coder or the best logic designer, I want to be the best architect who builds elegant systems."
    },
    {
      "type": "heading",
      "text": "what now"
    },
    {
      "type": "paragraph",
      "text": "I have unfortunately made peace with the fact that I may never reach the level of coding skills that I want to have. In this age, the only way to get to that level is to do my own personal projects and force myself to not use AI, which I have been doing from time to time, but that sort of part-time experience is definitely not enough to get to where I want to be."
    },
    {
      "type": "paragraph",
      "text": "That being said, I think I found a new passion and a way to prove to myself that I am a good engineer, and that is system design. These days, I find myself asking how a lot of the apps I use are designed and architected on the backend, and I have spent a lot of time trying to learn from these. Whether it be how Jira works or how Splunk is able to search through hundreds of thousands of records in a few seconds, I find myself really interested in these kinds of topics, and I want to learn."
    },
    {
      "type": "paragraph",
      "text": "Moving forward, I think I will be trying to understand how a lot of the apps we use today work in the background, and that will be my avenue for exploring and gaining intuition. Seeing how different teams have designed solutions, conversing with AI to test my knowledge and dive deeper into details that may not be officially published, and just reading about system design fundamentals will hopefully get me to the point I want to be."
    },
    {
      "type": "paragraph",
      "text": "I hope to write often about my learnings, and I think I have somewhat of a path forward to becoming a better engineer."
    }
  ]
},
  {
    "id": "a4d9f20",
    "date": "2026-10-28",
    "title": "what does it mean to be good at math?",
    "slug": "what-does-it-mean-to-be-good-at-math",
    "excerpt": "Thoughts on pattern recognition, intuition, and what being good at math can teach us about engineering.",
    "content": [
      {
        "type": "paragraph",
        "text": [
          "I have always thought of myself as being good at math. While I haven’t done any math competitions or Olympiads or anything, I have always found math to be one of the more comfortable subjects throughout school and college. I do believe that my GPA throughout high school and college can attest to my math skills, at least at an academic level. But recently, I had a conversation with my roommate, ",
          {
            "text": "Vikash Gunalan",
            "href": "https://www.linkedin.com/in/vikash-gunalan/"
          },
          ", who I have also always considered to be naturally gifted at math, about what it actually means to be good at math. And that got me thinking…"
        ]
      },
      {
        "type": "paragraph",
        "text": "For context, Vikash and I were in the same calculus course in high school, and we were the type to show up late to class, half-ass the homework, barely study, and somehow consistently score better than most of the class. When we talked about why we were good at math, the argument Vikash brought up was pattern recognition."
      },
      {
        "type": "paragraph",
        "text": "I did not particularly like that answer. To me, pattern recognition seemed to imply a lot of hard work and practice, eventually leading to the ability to identify the underlying concept or pattern we are supposed to use. But our experience in high school seemed to directly contradict that. We barely practiced, yet still performed well. However, thinking back, the most difficult part of that class was not necessarily the calculus concepts themselves, but the algebra required to solve the problems, which we had both recently spent a lot of time reviewing for SAT prep. So maybe we had developed that pattern recognition through practice, just not in the calculus classroom. That meant pattern recognition was still on the table."
      },
      {
        "type": "paragraph",
        "text": "Vikash and I also watched a good number of videos about famous mathematicians like Gauss, Euler, Newton, Ramanujan, and more. What fascinated me about these individuals was their ability to discover, develop, or formalize entirely new mathematical concepts. These mathematicians are legendary and undoubtedly some of the best to ever do it, but what actually made them so good? Was it simply a tremendous amount of interest that led to practice, which eventually led to extraordinary pattern recognition? That argument could certainly be made, but I couldn't help feeling that there was something more to it. Some sort of intuition, or perhaps an ability to visualize and reason about mathematical ideas in ways that other people couldn't."
      },
      {
        "type": "paragraph",
        "text": "I also have friends who struggled quite a bit in that same high school calculus class. Even after hours of studying and working through practice problems, they still struggled to score highly on exams. These are intelligent individuals, so what exactly made math more difficult for them? Was it a lack of pattern recognition when approaching unfamiliar problems? Was it a lack of intuition? Or was it an inability to visualize what was actually happening mathematically, such as understanding differentiation as a measure of instantaneous change or integration as the accumulation of quantities, often represented by the area under a curve?"
      },
      {
        "type": "paragraph",
        "text": "I think there is an important distinction here between knowing how to solve a problem and understanding why the solution works. Someone might recognize a certain type of integral and immediately know which technique to apply, but does that necessarily mean they understand the mathematics behind it? And conversely, someone might understand the underlying concept perfectly but struggle to perform the calculations quickly. Which of these people is better at math?"
      },
      {
        "type": "paragraph",
        "text": "After discussing this with Vikash and thinking about it myself, I still think it is an open question, but I have a few thoughts on how it can be approached."
      },
      {
        "type": "heading",
        "text": "the role of intuition"
      },
      {
        "type": "paragraph",
        "text": "I think being good at math has a lot to do with intuition."
      },
      {
        "type": "paragraph",
        "text": "My sister, who is significantly younger than me, occasionally asks for help with her math homework. I find that even when I don't remember the formulas required to solve a problem, I can often reason my way through it. For example, she recently had a problem involving finding the area of a sector of a circle. I didn't immediately remember the formula, but I understood that a sector was simply a fraction of the full circle, and that the fraction depended on the angle. From there, I could reason my way to the formula using what I already knew about circles and angles."
      },
      {
        "type": "paragraph",
        "text": "My sister, on the other hand, was seeing much of this content for the first time. She hadn't worked much with radians and was still relatively new to algebra, so naturally, the problem was more difficult for her."
      },
      {
        "type": "paragraph",
        "text": "What interests me about this example is that I wasn't necessarily remembering a specific formula or recognizing a problem I had solved before. Instead, I was using my understanding of the underlying concepts to reconstruct something I had forgotten. I didn't need to remember the solution because I understood enough to derive it."
      },
      {
        "type": "paragraph",
        "text": "And I think that distinction is important."
      },
      {
        "type": "paragraph",
        "text": "But reducing the entire question to intuition feels like a half-assed answer, to be honest. What does intuition even mean in this context? Is it some natural ability to understand mathematical ideas, or is it something that can be developed through experience? Does intuition come from understanding, or does understanding come from intuition?"
      },
      {
        "type": "paragraph",
        "text": "Vikash's argument about pattern recognition starts to make more sense here. Maybe pattern recognition is actually one of the ways we develop intuition. The more problems we solve, the more relationships we begin to recognize, and eventually those relationships become so familiar that we no longer have to consciously think about them."
      },
      {
        "type": "paragraph",
        "text": "But I still don't think the two are exactly the same."
      },
      {
        "type": "paragraph",
        "text": "To me, pattern recognition is often about recognizing something familiar and knowing how to respond to it. Intuition feels like something deeper. It is the ability to reason about a concept, understand how its different parts relate to one another, and use that understanding even when faced with something unfamiliar."
      },
      {
        "type": "paragraph",
        "text": "Of course, this distinction isn't absolute. Recognizing patterns can help build a deeper understanding, and intuition itself might be built from patterns we have internalized over time. But I think there is a difference between memorizing how a type of problem is solved and developing an understanding strong enough that you can reason through problems you have never seen before."
      },
      {
        "type": "paragraph",
        "text": "Maybe some people are naturally better at developing that understanding. Maybe they pick up on relationships faster, connect ideas more easily, or find it easier to visualize abstract concepts. But I also think intuition can be trained, especially when we focus less on memorizing procedures and more on understanding why those procedures work."
      },
      {
        "type": "heading",
        "text": "how does this translate to engineering?"
      },
      {
        "type": "paragraph",
        "text": "I want to take this one step further and talk about how this relates to engineering."
      },
      {
        "type": "paragraph",
        "text": "Vikash is a mechanical engineering student, and I am a computer engineering student. Being good at math has certainly helped both of us throughout our respective courses. But on a broader scale, I think the more valuable skill is not necessarily being able to solve mathematical problems quickly. It is being able to reason through complicated problems, break them down, and understand the systems behind them."
      },
      {
        "type": "paragraph",
        "text": "This is where I think the distinction between intuition and pattern recognition becomes especially important."
      },
      {
        "type": "paragraph",
        "text": "In engineering, you are constantly faced with problems that don't necessarily look like anything you have seen before. You can memorize formulas, algorithms, and design patterns, but eventually you will run into something where there isn't an immediately obvious solution. At that point, simply recognizing a familiar pattern might not be enough."
      },
      {
        "type": "paragraph",
        "text": "You need to understand the underlying principles well enough to reason your way toward a solution."
      },
      {
        "type": "paragraph",
        "text": "For example, when working with computer architecture, I think there is a meaningful difference between knowing how a processor pipeline works and actually understanding why it works the way it does. You might know what forwarding and stalling are, and when they are typically used. But understanding the dependencies between instructions, how data moves through the pipeline, and why certain hazards occur allows you to reason about entirely new architectural problems."
      },
      {
        "type": "paragraph",
        "text": "That is the kind of understanding I find most valuable. The kind where you can forget the exact implementation or formula but still have enough of a foundation to figure things out yourself."
      },
      {
        "type": "paragraph",
        "text": "And perhaps that is what I really mean by intuition. Not some mysterious ability to immediately know the answer, but a sufficiently deep understanding of the fundamentals that reasoning begins to feel natural."
      },
      {
        "type": "paragraph",
        "text": "I still don't know whether intuition is fundamentally different from pattern recognition, or whether it is simply what pattern recognition becomes after enough experience and understanding. There is probably a lot more nuance to it than either of our original arguments accounted for."
      },
      {
        "type": "paragraph",
        "text": "But I do think that being good at math is about more than recognizing which method to apply. It is about understanding concepts deeply enough that you can reason beyond the problems you have already seen."
      },
      {
        "type": "paragraph",
        "text": "And I think the same idea applies to engineering."
      },
      {
        "type": "paragraph",
        "text": "That also brings up another question I have been thinking about: What actually makes someone a good engineer? I have a few thoughts on that too, which I plan to write about soon."
      }
    ]
  },
  {
    "id": "e8b6c31",
    "date": "2026-10-16",
    "title": "how i took down a client's ai receptionist",
    "slug": "learning-from-failures-1-how-i-took-down-a-clients-ai-receptionist",
    "excerpt": "How an appointment-fetching enhancement hit an EHR rate limit, took down a client's AI receptionist, and taught me about concurrency, load testing, and communication.",
    "content": [
      {
        "type": "paragraph",
        "text": "I think it is very important as an engineer to fail. I believe it is one of the best ways to get down and dirty and really exercise your problem solving skills. In the age of AI, getting a reasonably good outcome without much problem solving is becoming increasingly common. I believe the engineers who will stand out are the ones who have failed enough times to know how to make good decisions and reason their way through difficult problems."
      },
      {
        "type": "paragraph",
        "text": "That is why I am going to be sharing one of my biggest failures today."
      },
      {
        "type": "heading",
        "text": "the failure"
      },
      {
        "type": "paragraph",
        "text": [
          "Earlier this year, I worked at ",
          {
            "text": "Kyron Medical",
            "href": "https://www.kyronmedical.com/"
          },
          ", a health tech startup bringing AI voice agents to medical practices. I joined the team tasked with leading our EHR (electronic health record) integrations. My job was to connect our app and its various services to new EHR systems, allowing us to do things like retrieve patient records, book appointments, and more."
        ]
      },
      {
        "type": "paragraph",
        "text": "Later on, I was put in charge of one of our newest and most promising products, our AI voice receptionist. This involved building voice agents capable of doing things like booking appointments for patients and providing requested information. I was working across the entire tech stack for this project, including the EHR integrations."
      },
      {
        "type": "paragraph",
        "text": "One of the enhancements I shipped was designed to retrieve as many available appointment slots as possible in a single session. This way, when presenting availability to a patient, our agent could list dates and times back to back without having to wait for another API call in the middle of the conversation."
      },
      {
        "type": "paragraph",
        "text": "Essentially, while the agent was speaking to a patient about something like their name or insurance information, the backend would rapidly make multiple API calls to build an internal list of available appointment dates and times."
      },
      {
        "type": "paragraph",
        "text": "When I tested this solution, it worked great. The overall call experience was much smoother and more human-like than before. Satisfied with my work, I pushed it to prod (at like 2 AM lol) and went to bed."
      },
      {
        "type": "paragraph",
        "text": "The next day, I had a big midterm for my computer architecture class (shoutout Purdue ECE 437), so I turned off my notifications for the whole day."
      },
      {
        "type": "paragraph",
        "text": "I would later learn that this was a big mistake."
      },
      {
        "type": "paragraph",
        "text": "When I finally logged back in after my exam, I was flooded with messages and missed Slack calls. Upon reading them, I learned that our biggest client had turned off our voice receptionist for the day."
      },
      {
        "type": "paragraph",
        "text": "Here's what happened."
      },
      {
        "type": "paragraph",
        "text": "When I pushed the rapid API calling enhancement, I had tested it on both my local machine and the production servers. However, in both cases, I was the only person \"calling\" the agent."
      },
      {
        "type": "paragraph",
        "text": "When patients started calling our client the next morning, around 8 AM, we suddenly had multiple people trying to book appointments at the same time. With 10+ patients calling simultaneously, and each conversation triggering multiple rapid API requests, we hit the EHR's rate limit for its appointment fetching endpoint."
      },
      {
        "type": "paragraph",
        "text": "As a result, none of our client's patients could book appointments through our receptionist, and the service was eventually turned off for the day."
      },
      {
        "type": "paragraph",
        "text": "This was a huge oversight on my part, and my mistake had a much more far-reaching impact than I could have imagined."
      },
      {
        "type": "paragraph",
        "text": "Safe to say, my CEO was not happy with me."
      },
      {
        "type": "paragraph",
        "text": "I quickly went back in to limit the number of API requests allowed per call and added other guardrails to prevent the same issue from happening again. I also wrote a script to simulate multiple patients calling our receptionist simultaneously, so I could see how the fixes held up under load."
      },
      {
        "type": "paragraph",
        "text": "After testing everything, I pushed the fixes, and our client put the agent back up. It worked perfectly from that day onward."
      },
      {
        "type": "paragraph",
        "text": "However, one full day of outage is a big deal, and we had to work hard to regain the trust of the medical practice we were serving."
      },
      {
        "type": "heading",
        "text": "what i learned"
      },
      {
        "type": "paragraph",
        "text": "I learned a lot from this experience, the first and foremost being to think through as many edge cases as possible and test extensively before pushing code."
      },
      {
        "type": "paragraph",
        "text": "While this was a lesson constantly emphasized in school, I somehow failed to consider what would happen when too many people tried to use the service at once. This is one of the most fundamental problems engineers have to think about when designing systems, yet I completely overlooked it."
      },
      {
        "type": "paragraph",
        "text": "In trying to ship code fast and fail fast, which I believe is a trait startups often strive for, I should have been much more careful in my execution. Moving quickly is important, but that doesn't mean skipping the work needed to make sure something is actually ready for production."
      },
      {
        "type": "paragraph",
        "text": "I also learned about the far-reaching effects that a seemingly simple bug can have, and how with more access comes way more responsibility."
      },
      {
        "type": "paragraph",
        "text": "One of my biggest gripes with working in corporate environments is the number of hoops you have to jump through to make even simple changes to prod. However, this experience showed me exactly why those checks exist. Having systems in place to review, test, and validate changes before deployment can prevent mistakes that end up affecting real people."
      },
      {
        "type": "paragraph",
        "text": "Lastly, I learned an important lesson about communication."
      },
      {
        "type": "paragraph",
        "text": "Had I kept my notifications on, I could have handled the problem much sooner, or at least delegated it to someone else if I was busy with my exam. I think one of the most overlooked aspects of engineering is the importance of soft skills and communication. This experience was a real eye-opener for me to be more aware and accountable, especially when I have committed myself to something."
      },
      {
        "type": "paragraph",
        "text": "At the end of the day, I think this is exactly why failure is so important. I could have learned about rate limits, concurrency, load testing, and production safeguards in a classroom, but actually experiencing the consequences of overlooking them taught me something that I won't forget anytime soon."
      },
      {
        "type": "paragraph",
        "text": "I hope whoever reads this had fun hearing about my failure, and hopefully learned something from it too!"
      }
    ]
  },
  {
    "id": "7c4a9e2",
    "date": "2026-10-11",
    "title": "how i built this site",
    "slug": "how-i-built-this-site",
    "excerpt": "How I added a live LeetCode tracker to my portfolio without a backend or database.",
    "content": [
      {
        "type": "paragraph",
        "text": "I added a blog to my portfolio because I wanted to talk about my engineering thought process and share some of the experiences and failures that I have had. Partly for my own documentation purposes, but also in case someone is bored enough to stalk my portfolio and read some entries."
      },
      {
        "type": "paragraph",
        "text": "The first thing I want to talk about is how I designed this site and its features."
      },
      {
        "type": "paragraph",
        "text": [
          "It started as a frontend only Vercel project, since it just needed to showcase who I was. I love Vercel. It is so easy to use ",
          {
            "text": "Next.js",
            "href": "https://nextjs.org/"
          },
          " and get a webpage up and running in under 10 minutes. I especially like how easy it is to add custom domains and things like analytics and observability."
        ]
      },
      {
        "type": "paragraph",
        "text": "Anyways, I was (and still am) very much struggling with keeping up with LeetCode practice. I thought that one thing that could keep me accountable is a live progress tracker or streak that can be seen on some sort of public interface. I decided that my portfolio was the perfect place for that lol."
      },
      {
        "type": "heading",
        "text": "how i built it"
      },
      {
        "type": "paragraph",
        "text": [
          "I did not want to pay for anything more on this site beyond the domain ",
          {
            "text": "hitaesh.com",
            "href": "https://hitaesh.com/"
          },
          ", so I really wanted to avoid things like a backend, database, and other services. At the same time, I needed a way to keep track of my progress, both past and live."
        ]
      },
      {
        "type": "paragraph",
        "text": "That is when I realized that:"
      },
      {
        "type": "orderedList",
        "items": [
          "My NeetCode submissions already automatically sync to a GitHub repository (a cool feature from NeetCode themselves, thank you very much!).",
          "GitHub information for public repositories is easily retrievable through a public API."
        ]
      },
      {
        "type": "paragraph",
        "text": "With that information, I simply added a GitHub workflow to my NeetCode submissions repository. Whenever a new commit is created by a submission sync, the workflow kicks off a script I wrote (that also lives in the same repo), which updates a JSON file that, you guessed it, lives in the NeetCode submissions repo."
      },
      {
        "type": "paragraph",
        "text": "The JSON contains all the information my portfolio needs, from which problems were completed to their difficulty and other metadata. It is all publicly accessible. The portfolio retrieves that JSON, performs calculations for things like streaks and other statistics on the frontend, and displays everything in a pretty fashion."
      },
      {
        "type": "paragraph",
        "text": "I thought that was a really cool way to solve a problem that might typically be thought to need a proper backend service, APIs, and a database or some other storage method. My use case is lightweight, so I am happy with my lightweight solution!"
      },
      {
        "type": "heading",
        "text": "some other thoughts"
      },
      {
        "type": "paragraph",
        "text": "Some thoughts I had while developing this were about creating a personal AI agent that checks the website, and if I miss a streak, either berates me on WhatsApp (cuz free texting API lol) or just publicly shames me on my website."
      },
      {
        "type": "paragraph",
        "text": "However, that requires API costs and some level of upkeep that I just did not feel like implementing at the moment. But it may come in the future."
      },
      {
        "type": "paragraph",
        "text": "That being said, I do think personal AI agents that integrate with our personal lives are the future, and I have tons of ideas on how that may look. Interestingly, I think my ideas are being validated by the creation of Meta Muse and the new DoorDash text to order agent they released."
      },
      {
        "type": "paragraph",
        "text": "I have a lot of thoughts on this, and will definitely share them in future posts."
      },
      {
        "type": "paragraph",
        "text": "Thanks for reading!"
      }
    ]
  }
];

export function groupEntries(entries: BlogEntry[]) {
  const groups = new Map<string, BlogEntry[]>();
  for (const entry of [...entries].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))) {
    const group = groups.get(entry.date) ?? [];
    group.push(entry);
    groups.set(entry.date, group);
  }
  return Array.from(groups, ([date, entries]) => ({ date, entries }));
}
