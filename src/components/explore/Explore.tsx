import { useState } from 'react';
import truncateEthAddress from 'truncate-eth-address';
// import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import Spinner from 'react-bootstrap/Spinner';
import CardModal from '../layouts/CardModal';
import { Link } from '@tanstack/react-router';

function Explore() {

    // Mocked for migration purposes:
    const isLoading = false;
    const validDirectListings: any[] = [];

    const [modalShow, setModalShow] = useState(false);

    return (
        <section className="tf-section tf-explore tf-filter tf-center">
            <div className="tf-container">
                <div className="row">
                    <div className="col-md-12">
                        <div className="tf-heading style-2 wow fadeInUp">
                            <h4 className="heading">Explore</h4>
                        </div>
                    </div>
                    <div className="col-md-12">
                        {isLoading
                            ? <div className="d-flex justify-content-center">
                                <Spinner animation="border" variant="light" role={'status'}><span className="visually-hidden">Loading...</span></Spinner>
                            </div>
                            : <div className="row tf-filter-container wow fadeInUp">
                                {validDirectListings?.map(idx => (
                                    <div key={idx?.asset?.id} className="col-xl-3 col-lg-4 col-md-6 col-sm-6 tf-loadmore 3d pixel">
                                        <div className="sc-product style3">
                                            <div className="features">
                                                <div className="product-media">
                                                    <img src={idx?.asset?.image} alt="images" />
                                                </div>
                                            </div>
                                            <div className="content">
                                                <div className="details-product">
                                                    <div className="title"><a href="#">{idx?.asset?.name}</a></div>
                                                    <div className="creator"><a href="#">{truncateEthAddress(idx?.creatorAddress)}</a></div>
                                                </div>
                                                <div className="price">
                                                    <div className="subtitle">Current bid</div>
                                                    <div className="cash">{`${idx?.currencyValuePerToken?.displayValue}${idx?.currencyValuePerToken?.symbol}`}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        }
                    </div>
                    <div className="col-md-12">
                        <div className="btn-loadmore mt8 wow fadeInUp">
                            <Link to="/explore-v3" className="tf-button loadmore style-4">Load more</Link>
                        </div>
                    </div>
                </div>
            </div>
            <CardModal
                show={modalShow}
                onHide={() => setModalShow(false)}
            />
        </section>
    );
}

export default Explore;
