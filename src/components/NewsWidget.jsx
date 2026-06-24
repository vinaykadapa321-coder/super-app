import {useEffect, useState} from 'react'

const NewsWidget = () => {
  const [news, setNews] = useState([])

  useEffect(() => {
    setNews([
      'AI is transforming software development',
      'React 19 released with new features',
      'JavaScript remains most popular language',
    ])
  }, [])

  return (
    <div>
      <h2>News</h2>

      {news.map(item => (
        <p key={item}>{item}</p>
      ))}
    </div>
  )
}

export default NewsWidget