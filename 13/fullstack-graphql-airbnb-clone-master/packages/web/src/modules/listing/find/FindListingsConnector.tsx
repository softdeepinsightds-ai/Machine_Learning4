import * as React from "react";
import { Card } from "antd";
import { withFindListings, WithFindListings } from "@abb/controller";
import { Link } from "react-router-dom";

const { Meta } = Card;

class C extends React.PureComponent<WithFindListings> {
  render() {
    const { listings, loading, error } = this.props;

    if (loading) {
      return <div>...loading</div>;
    }

    if (error) {
      return (
        <div role="alert">
          Could not load listings. Make sure the server is running and try
          again.
        </div>
      );
    }

    if (listings.length === 0) {
      return <div>No listings are available yet.</div>;
    }

    return (
      <div>
        {listings.map(l => (
          <Card
            key={`${l.id}-card`}
            hoverable={true}
            style={{ width: 240 }}
            cover={l.pictureUrl && <img alt="example" src={l.pictureUrl} />}
          >
            <Link to={`/listing/${l.id}`}>
              <Meta title={l.name} description={l.owner.email} />
            </Link>
          </Card>
        ))}
      </div>
    );
  }
}

export const FindListingsConnector = withFindListings(C);
