 export const formatingArticles=(response:any)=>{
    let articles:any[]=[]

  if(response.knowledgeGraph){
  articles.push({
    title:response.knowledgeGraph.title,
    link:response.knowledgeGraph.descriptionLink ||" ",
    summary:response.knowledgeGraph.description,
    source:response.knowledgeGraph.descriptionSource,
    imageUrl:response.knowledgeGraph.imageUrl,
  })
  }

  if(response.topStories){
    response.topStories.map((item:any)=>{
      articles.push({
        title:item.title,
        link:item.link,
        source:item.source,
        date:item.date,
        imageUrl:item.imageUrl,
      })
    })
  }

  if(response.organic){
    response.organic.forEach((item:any)=>{
      articles.push({
        title:item.title,
        link:item.link,
        summary:item.snippet,
        sitelinks:item.sitelinks,
        date:item.date
      })
    })
  }

  return articles
 }