import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import ReviewForm from '../Components/ReviewForm';

const CourtDetailScreen = ({ route }) => {
  const { court } = route.params;
  const [reviews, setReviews] = useState(court.reviews || []);
  const [showReviewForm, setShowReviewForm] = useState(false);

  const handleAddReview = review => {
    const newReviews = [...reviews, review];
    setReviews(newReviews);
    setShowReviewForm(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        // source={{ uri: court.imageUrl }}
        source={require('../Assets/Images/default-court.jpg')}
        style={styles.image}
        defaultSource={require('../Assets/Images/default-court.jpg')}
      />
      <View style={styles.content}>
        <Text style={styles.name}>{court.name}</Text>
        <Text style={styles.location}>{court.location}</Text>

        <View style={styles.ratingContainer}>
          <Icon name="star" size={20} color="#FFD700" />
          <Text style={styles.rating}>{court.rating}</Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Details</Text>
          <Text style={styles.detail}>Surface: {court.surface}</Text>
          <Text style={styles.detail}>
            Number of Courts: {court.numberOfCourts}
          </Text>
          <Text style={styles.detail}>Price: ${court.pricePerHour}/hour</Text>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Amenities</Text>
          <View style={styles.amenitiesContainer}>
            {court.amenities.map((amenity, index) => (
              <View key={index} style={styles.amenityItem}>
                <Icon name="checkmark-circle" size={16} color="#2E8B57" />
                <Text style={styles.amenityText}>{amenity}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.reviewsSection}>
          <Text style={styles.sectionTitle}>Reviews</Text>
          {!showReviewForm && (
            <TouchableOpacity
              style={styles.addReviewButton}
              onPress={() => setShowReviewForm(true)}
            >
              <Text style={styles.addReviewText}>Add Review</Text>
            </TouchableOpacity>
          )}

          {showReviewForm && <ReviewForm onSubmit={handleAddReview} />}

          {reviews.map((review, index) => (
            <View key={index} style={styles.reviewItem}>
              <View style={styles.reviewHeader}>
                <View style={styles.reviewRating}>
                  {[...Array(5)].map((_, i) => (
                    <Icon
                      key={i}
                      name={i < review.rating ? 'star' : 'star-outline'}
                      size={16}
                      color="#FFD700"
                    />
                  ))}
                </View>
                <Text style={styles.reviewDate}>
                  {new Date(review.date).toLocaleDateString()}
                </Text>
              </View>
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  location: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  rating: {
    marginLeft: 5,
    fontSize: 18,
    color: '#333',
  },
  infoSection: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  detail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  amenitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    marginBottom: 10,
  },
  amenityText: {
    marginLeft: 5,
    color: '#666',
  },
  reviewsSection: {
    marginTop: 20,
  },
  addReviewButton: {
    backgroundColor: '#2E8B57',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 15,
  },
  addReviewText: {
    color: 'white',
    fontWeight: 'bold',
  },
  reviewItem: {
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  reviewRating: {
    flexDirection: 'row',
  },
  reviewDate: {
    color: '#666',
    fontSize: 12,
  },
  reviewComment: {
    color: '#333',
  },
});

export default CourtDetailScreen;
