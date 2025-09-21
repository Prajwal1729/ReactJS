import {useEffect,useState} from "react";
import NewsItem from "./NewsItem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";

const News = (props)=>{
  const [articles,setArticles] = useState([]);
 // console.log(articles);
  const [loading,setLoading] = useState(true);
  const [page,setPage] = useState(1);
  const [totalResults,setTotalResults] = useState(0);

  
// document.title = `${
//   this.props.category.charAt(0).toUpperCase() + this.props.category.slice(1)
// } - NewsHunt`;
  

  const updateNews = async () => {
    // this.props.setProgress(10);
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apikey=4f96a85eeb4141c5a8feec7f3d4d839e&page=${page}&pageSize=${props.pageSize}`;
    setLoading(true);
    // console.log(url);
    let data = await fetch(url);
    // this.props.setProgress(30);
    let parsedData = await data.json();
    // this.props.setProgress(50);
    //  console.log(parsedData);
    setArticles(parsedData.articles);
    setTotalResults(parsedData.totalResults);
    setLoading(false);
    // this.props.setProgress(70);
    // this.props.setProgress(100);
  }

  useEffect(()=>{
    updateNews();
    // eslint-disable-next-line
  }, [])


  const fetchMoreData = async () => {
    const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apikey=4f96a85eeb4141c5a8feec7f3d4d839e&page=${page + 1}&pageSize=${props.pageSize}`;
    // console.log(url);
    setPage(page + 1);
    let data = await fetch(url);
    let parsedData = await data.json();
    //  console.log(parsedData);
    setArticles(articles.concat(parsedData.articles));
    setTotalResults(parsedData.totalResults);
  };

  return (
    <>
      <h1 className="text-center" style={{ margin: "35px 0px", marginTop: '90px' }}>
        NewsHunt - Top{" "}
        {props.category.charAt(0).toUpperCase() +
          props.category.slice(1)}{" "}
          Headlines{" "}
        </h1>
        {/* {this.state.loading && <Spinner/>} */}
       
         
            <InfiniteScroll
              dataLength={articles.length}
              next={fetchMoreData}
              hasMore={articles.length !== totalResults}
              loader={<Spinner />}
            >
          <div className="container">
            <div className="row">
              {articles.map((ele) => {
                return (
                  <div className="col-md-4" key={ele.url}>
                    <NewsItem
                      title={
                        ele.title
                          ? ele.title.slice(0, 45)
                          : "No Title Available"
                      }
                      description={
                        ele.description
                          ? ele.description.slice(0, 88)
                          : "No Description Available"
                      }
                      imageUrl={ele.urlToImage}
                      newsUrl={ele.url}
                      author={ele.author}
                      publishedAt={ele.publishedAt}
                      source={
                        ele.source.name
                          ? ele.source.name.slice(0, 10)
                          : "Unknown"
                      }
                    />
                  </div>
                );
              })}
              </div>
              </div>
            </InfiniteScroll>
          </>
    );
  };


 News.defaultProps = {
    country: "in",
    pageSize: 8,
    category: "general",
  };

  News.propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
  };

export default News;
