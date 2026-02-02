import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '../services/supabase';
import { Subscription } from '../types';
import { Colors } from '../constants/colors';

export default function SubscriptionsScreen() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubscriptions();
  }, []);

  const loadSubscriptions = async () => {
    try {
      // TEMPORARILY USING MOCK DATA FOR TESTING
      // const { data: { user } } = await supabase.auth.getUser();
      // if (!user) return;

      // const { data, error } = await supabase
      //   .from('subscriptions')
      //   .select('*, creator:users(*)')
      //   .eq('subscriber_id', user.id)
      //   .eq('status', 'active');

      // if (error) throw error;
      // setSubscriptions(data || []);
      
      // Mock data for testing
      const mockSubscriptions: Subscription[] = [
        {
          id: '1',
          subscriber_id: '1',
          creator_id: '2',
          stripe_subscription_id: 'sub_123',
          status: 'active',
          current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          created_at: new Date().toISOString(),
          creator: {
            id: '2',
            email: 'taco@example.com',
            username: 'tacoking',
            full_name: 'Taco Master',
            is_creator: true,
            subscription_price: 4.99,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        },
        {
          id: '2',
          subscriber_id: '1',
          creator_id: '3',
          stripe_subscription_id: 'sub_456',
          status: 'active',
          current_period_end: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString(),
          created_at: new Date().toISOString(),
          creator: {
            id: '3',
            email: 'sweet@example.com',
            username: 'sweettreats',
            full_name: 'Sweet Treats',
            is_creator: true,
            subscription_price: 6.99,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        },
      ];
      setSubscriptions(mockSubscriptions);
    } catch (error) {
      console.error('Error loading subscriptions:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const renderSubscription = ({ item }: { item: Subscription }) => (
    <View style={styles.subscriptionCard}>
      <Image
        source={{ uri: item.creator?.avatar_url || 'https://via.placeholder.com/60' }}
        style={styles.avatar}
      />
      <View style={styles.subscriptionInfo}>
        <Text style={styles.creatorName}>
          {item.creator?.full_name || item.creator?.username || 'Unknown'}
        </Text>
        <Text style={styles.creatorHandle}>
          @{item.creator?.username || 'unknown'}
        </Text>
        <View style={styles.subscriptionDetails}>
          <View style={styles.detailRow}>
            <Ionicons name="cash" size={16} color={Colors.textSecondary} />
            <Text style={styles.detailText}>
              ${item.creator?.subscription_price?.toFixed(2) || '0.00'}/month
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Ionicons name="calendar" size={16} color={Colors.textSecondary} />
            <Text style={styles.detailText}>
              Renews {formatDate(item.current_period_end)}
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.manageButton}>
          <Text style={styles.manageButtonText}>Manage subscription</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Subscriptions</Text>
      </View>
      {subscriptions.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="tv-outline" size={64} color={Colors.textSecondary} />
          <Text style={styles.emptyText}>No active subscriptions</Text>
          <Text style={styles.emptySubtext}>
            Subscribe to creators to unlock premium content
          </Text>
        </View>
      ) : (
        <FlatList
          data={subscriptions}
          renderItem={renderSubscription}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
  },
  listContent: {
    padding: 20,
  },
  subscriptionCard: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  subscriptionInfo: {
    flex: 1,
  },
  creatorName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  creatorHandle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  subscriptionDetails: {
    gap: 8,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  manageButton: {
    marginTop: 8,
  },
  manageButtonText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
