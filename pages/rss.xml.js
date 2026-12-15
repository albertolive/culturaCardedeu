const EMPTY_RSS = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0">
  <channel>
    <title>Cultura Cardedeu</title>
    <link>https://www.esdeveniments.cat/cardedeu</link>
    <description>L'agenda cultural de Cardedeu s'ha mogut a esdeveniments.cat/cardedeu</description>
  </channel>
</rss>
`;

export const getServerSideProps = async (context) => {
  if (context && context.res) {
    context.res.setHeader("content-type", "text/xml; charset=utf-8");
    context.res.setHeader(
      "cache-control",
      "public, max-age=3600, s-maxage=3600"
    );
    context.res.write(EMPTY_RSS);
    context.res.end();
  }

  return {
    props: {},
  };
};

const RssPage = () => null;

export default RssPage;
