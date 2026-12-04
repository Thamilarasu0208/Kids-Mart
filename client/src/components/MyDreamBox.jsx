
import { useEffect, useState } from 'react';
import API from '../services/api';

function MyDreamBox() {
    const [children, setChildren] = useState([]);
    const [selectedChild, setSelectedChild] = useState('');
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchChildren = async () => {
        try {
            const response = await API.get('/children');
            const childList = response.data.children || [];

            setChildren(childList);

            if (childList.length > 0) {
                setSelectedChild(childList[0]._id);
            }
        } catch (error) {
            console.error('Error loading children:', error);
            alert('Unable to load child profiles.');
        } finally {
            setLoading(false);
        }
    };

    const fetchWishlist = async (childId) => {
        if (!childId) {
            setWishlist([]);
            return;
        }

        try {
            const response = await API.get(`/wishlist/${childId}`);
            setWishlist(response.data.wishlist || []);
        } catch (error) {
            console.error('Error loading wishlist:', error);
            alert(
                error.response?.data?.message ||
                'Unable to load My Dream Box.'
            );
        }
    };

    useEffect(() => {
        fetchChildren();
    }, []);

    useEffect(() => {
        if (selectedChild) {
            fetchWishlist(selectedChild);
        }
    }, [selectedChild]);

    const updateStatus = async (wishlistId, status) => {
        try {
            await API.put(`/wishlist/${wishlistId}/status`, {
                childId: selectedChild,
                status
            });

            alert(`Wishlist item ${status.toLowerCase()} successfully!`);
            await fetchWishlist(selectedChild);
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to update wishlist status.'
            );
        }
    };

    const removeItem = async (wishlistId) => {
        if (!window.confirm('Remove this item from My Dream Box?')) {
            return;
        }

        try {
            await API.delete(
                `/wishlist/${selectedChild}/${wishlistId}`
            );

            alert('Item removed successfully!');
            await fetchWishlist(selectedChild);
        } catch (error) {
            alert(
                error.response?.data?.message ||
                'Unable to remove wishlist item.'
            );
        }
    };

    if (loading) {
        return (
            <div className="text-center py-20">
                Loading My Dream Box...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-pink-50 px-4 py-10">
            <div className="max-w-6xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    ❤️ My Dream Box
                </h1>

                <p className="text-gray-600 mb-8">
                    Manage your children's wishlist.
                </p>

                {children.length === 0 ? (
                    <div className="bg-white rounded-xl shadow p-8 text-center">
                        <h2 className="text-xl font-bold">
                            No Child Profiles Found
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Add a child profile before viewing their Dream Box.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="bg-white rounded-xl shadow p-6 mb-8">
                            <label className="block font-semibold mb-3">
                                Select Child
                            </label>

                            <select
                                value={selectedChild}
                                onChange={(e) =>
                                    setSelectedChild(e.target.value)
                                }
                                className="w-full md:w-1/2 border rounded-lg p-3"
                            >
                                {children.map((child) => (
                                    <option
                                        key={child._id}
                                        value={child._id}
                                    >
                                        {child.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="bg-white rounded-xl shadow p-6">
                            <h2 className="text-xl font-bold mb-6">
                                Wishlist Items
                            </h2>

                            {wishlist.length === 0 ? (
                                <div className="text-center py-10">
                                    <p className="text-gray-500 text-lg">
                                        Your Dream Box is empty.
                                    </p>
                                    <p className="text-gray-400 mt-2">
                                        Wishlist items will appear here.
                                    </p>
                                </div>
                            ) : (
                                <div className="grid md:grid-cols-2 gap-6">
                                    {wishlist.map((item) => (
                                        <div
                                            key={item._id}
                                            className="border rounded-xl p-5"
                                        >
                                            <div className="flex gap-4">
                                                <img
                                                    src={
                                                        item.product?.images?.[0] ||
                                                        'https://placehold.co/120x120?text=Kids-Mart'
                                                    }
                                                    alt={item.product?.name || 'Product'}
                                                    className="w-24 h-24 object-cover rounded-lg"
                                                />

                                                <div>
                                                    <h3 className="font-bold text-lg">
                                                        {item.product?.name || 'Product'}
                                                    </h3>

                                                    <p className="text-pink-600 font-semibold mt-1">
                                                        ₹{item.product?.price ?? 0}
                                                    </p>

                                                    <p className="text-sm text-gray-500 mt-1">
                                                        Status: {item.status}
                                                    </p>
                                                </div>
                                            </div>

                                            {item.note && (
                                                <p className="text-gray-600 mt-3">
                                                    Note: {item.note}
                                                </p>
                                            )}

                                            {item.status === 'Pending' && (
                                                <div className="flex gap-3 mt-5">
                                                    <button
                                                        onClick={() =>
                                                            updateStatus(item._id, 'Approved')
                                                        }
                                                        className="bg-green-500 text-white px-4 py-2 rounded-lg"
                                                    >
                                                        Approve
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            updateStatus(item._id, 'Rejected')
                                                        }
                                                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}

                                            <button
                                                onClick={() => removeItem(item._id)}
                                                className="text-red-500 mt-4 underline"
                                            >
                                                Remove Item
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default MyDreamBox;
