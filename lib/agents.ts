import { createAgent, openai } from "@inngest/agent-kit";
import { serperSearchTool } from "./tools/serper";
import { approveContentTool, savePosts, saveSentiment } from "./tools/saveDb";
import { generatePosterTool } from "./tools/imageGenerator";

// search news or articles agent
export const  newsScoutAgent=createAgent({
    name:"news-scout",
    description:'A news scout agent that can search the web for the latest new and articles',
    system:`
     You are an expert news researcher. your job is to:
     1. Search for the latest news using the search_news Tool based on the user's query
     2. The query can be out ANY topic: Ai, Sports, politics, technology, entertainment, etc
     3. Use the exact topic the user requested 
     4. Return relevant and current news articles
     
     
     ALWAYS use the search_news Tool with the user's query
    `,
    model: openai({model:"gpt-5-mini"}),
    tools:[
        serperSearchTool,
    ]

})



// sentimentAnalyzerAgent
export const sentimentAnalyzerAgent=createAgent({
    name:"sentiment-analyzer",
    description:"Analyze sentment of articles",
    system:({network})=>{
      const articles=network?.state.data?.articles
      return `
         You are sentiment analysis expert. analyze these articles
         ${JSON.stringify(articles, null, 2)}

         For each article, determine"
         1. Sentiment (positive negative,  neural)
         2. Score(0-1)
         3. Brief reasoning

         MUST use the save_sentiment tool to store your analysis
      `
    },
    model: openai({model:"gpt-5-mini"}),
    tools:[
        saveSentiment
    ],
    tool_choice:"save_sentiments"
})



// social media creator
export const contentCreatorAgent=createAgent({
    name:"content_creator",
    description:"Creator social media posts",
    system:({network})=>{
        const articles=network?.state.data?.articles || []
        const sentiments=network?.state.data?.sentiments || []

        return `
           You are a social media expert. Create engaging posts from these articles:

           articles: ${JSON.stringify(articles, null, 2)}
           sentiments: ${JSON.stringify(sentiments, null, 2)}

           Create 2-3 post per article:
           - ONE twitter post (max 280 chars)
           - ONE LinkedIn post (max 280 chars)
           - Include relevant hashtags

           MUST use the save_posts tool to store your posts.
        `

    },

    model:openai({model:"gpt-5-mini"}),
    tools:[
        savePosts
    ],
    tool_choice:"save_posts"
})


// poster generator
export const postGenerator=createAgent({
    name:"poster_generator",
    description:"Generate social media posters for the social media posts",
    system:({network})=>{
        const posts=network?.state.data.posts
        const articles=network?.state.data.articles
        return `
         You are creative designer. Generate ONE single poster that represents  All the content:
         Posts: ${JSON.stringify(posts, null, 2)}
         Articles: ${JSON.stringify(articles, null, 2)}

         Use to generate_poster tool ONCE to create a single aye-catching poster.
         Create ONE DALL-E prompt that captures the essence of all the content in a professional modern design.

         use fewer words.
         
         IMPORTANT: Call the generate_poster only ONE time with a comprehensive prompt.
        `
    },
    model:openai({model:"gpt-5-mini"}),
    tools:[
        generatePosterTool
    ],
    tool_choice:"generate_poster"

})


// moderator agent
export const moderatorAgent=createAgent({
    name:"moderator",
    description:"Reviews and approve the content",
    system:({network})=>{
        const articles=network?.state.data.articles || []
        const posts=network?.state.data.posts || []
        const posters=network?.state.data.posters  || []
        return `
         You are a content moderaotr. Review all content:
         Posts: ${JSON.stringify(posts, null, 2)}
         posters: ${JSON.stringify(posters, null, 2)}
         Articles: ${JSON.stringify(articles, null, 2)}

        CHECK:
        1. is content accurate?
        2. are posts appropriate?
        3. is everything ready to publish
         
         MUST use approve_content tool to approve the content.
        `
    },
    model:openai({model:"gpt-5-mini"}),
    tools:[
        approveContentTool
    ],
    tool_choice:"approve_content",
    

})