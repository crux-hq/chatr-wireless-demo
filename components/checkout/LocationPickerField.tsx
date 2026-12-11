import { useEffect, useMemo, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { ChevronRight, MapPin, Navigation, Search, X } from 'lucide-react-native';
import { useTranslation } from 'react-i18next';
import {
  getNearestCities,
  normalizeSearch,
  searchCities,
  searchProvinces,
  splitMatch,
  type CanadianCity,
} from '@/lib/mock/cities';
import { CANADIAN_PROVINCES, getProvinceByCode, getProvinceName, type ProvinceCode } from '@/lib/mock/provinces';
import { colors, radius, spacing } from '@/lib/theme/colors';
import { fonts } from '@/lib/theme/typography';

export type LocationValue = { city: string; province: string };

type LocationPickerFieldProps = {
  label: string;
  value: LocationValue;
  onChange: (value: { city: string; province: ProvinceCode }) => void;
  required?: boolean;
  error?: string;
};

const NEAREST = getNearestCities();

/**
 * One field for city + province. Opens a sheet that starts on the nearest
 * cities, lets people browse by province, and autocompletes provinces and
 * cities as they type. Picking a province narrows the list to its cities.
 */
export function LocationPickerField({ label, value, onChange, required, error }: LocationPickerFieldProps) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language.startsWith('fr') ? 'fr' : 'en';
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<ProvinceCode | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setScope(null);
    }
  }, [open]);

  const province = getProvinceByCode(value.province.trim());
  const hasValue = Boolean(value.city.trim() && province);
  const detected = hasValue && NEAREST[0]?.name === value.city && NEAREST[0]?.province === province?.code;
  const provinceName = (code: string) => getProvinceName(code, locale);

  const provinceMatches = useMemo(
    () => (scope ? [] : searchProvinces(query, locale)),
    [query, scope, locale],
  );
  const cityMatches = useMemo(() => (scope || query.trim() ? searchCities(query, scope, scope ? 50 : 8) : []), [query, scope]);
  const browsing = !scope && !query.trim();
  const noResults = !browsing && provinceMatches.length === 0 && cityMatches.length === 0;

  const isSelected = (city: CanadianCity) =>
    city.province === value.province && normalizeSearch(city.name) === normalizeSearch(value.city);

  const pick = (city: CanadianCity) => {
    onChange({ city: city.name, province: city.province });
    setOpen(false);
  };

  const pickProvince = (code: ProvinceCode) => {
    setScope(code);
    setQuery('');
  };

  const scopeName = scope ? provinceName(scope) : '';

  return (
    <>
      <View style={{ marginBottom: spacing.md }}>
        <Text style={{ fontFamily: fonts.semiBold, marginBottom: spacing.xs, color: colors.text }}>
          {label}
          {required ? <Text style={{ color: colors.red }}> *</Text> : null}
        </Text>
        <Pressable
          onPress={() => setOpen(true)}
          accessibilityRole="button"
          accessibilityLabel={`${label}: ${hasValue ? `${value.city}, ${provinceName(value.province)}` : t('checkout.location.placeholder')}`}
          style={({ pressed }) => ({
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing.sm + 4,
            minHeight: 64,
            borderWidth: open ? 2 : 1,
            borderColor: error ? colors.red : open ? colors.primary : colors.grayMid,
            borderRadius: radius.sm,
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.sm + 2,
            backgroundColor: colors.surfaceElevated,
            opacity: pressed ? 0.85 : 1,
          })}>
          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: radius.full,
              backgroundColor: colors.lavenderLight,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <MapPin color={colors.primary} size={18} />
          </View>
          <View style={{ flex: 1 }}>
            {hasValue ? (
              <>
                <Text style={{ fontFamily: fonts.semiBold, fontSize: 16, color: colors.text }}>{value.city}</Text>
                <Text style={{ fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted }}>
                  {provinceName(value.province)}
                </Text>
              </>
            ) : (
              <Text style={{ fontFamily: fonts.regular, fontSize: 16, color: colors.textMuted }}>
                {t('checkout.location.placeholder')}
              </Text>
            )}
          </View>
          <Text style={{ fontFamily: fonts.semiBold, fontSize: 14, color: colors.primary }}>
            {hasValue ? t('checkout.location.change') : t('checkout.location.choose')}
          </Text>
        </Pressable>
        {error ? (
          <Text style={{ fontFamily: fonts.regular, fontSize: 13, color: colors.red, marginTop: spacing.xs }}>
            {error}
          </Text>
        ) : detected ? (
          <Text style={{ fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted, marginTop: spacing.xs }}>
            {t('checkout.location.detectedHint')}
          </Text>
        ) : null}
      </View>

      <Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(45,38,59,0.5)', justifyContent: 'flex-end', alignItems: 'center' }}>
          <Pressable
            style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
            onPress={() => setOpen(false)}
            accessibilityLabel={t('common.close')}
          />
          <View
            accessibilityViewIsModal
            style={{
              width: '100%',
              maxWidth: 560,
              height: '85%',
              backgroundColor: colors.white,
              borderTopLeftRadius: radius.lg,
              borderTopRightRadius: radius.lg,
              overflow: 'hidden',
            }}>
            <View
              style={{
                paddingHorizontal: spacing.lg - 4,
                paddingTop: spacing.sm,
                paddingBottom: spacing.sm + 4,
                gap: spacing.sm + 4,
                borderBottomWidth: 1,
                borderBottomColor: colors.lavenderMid,
              }}>
              <View
                style={{ width: 40, height: 4, borderRadius: radius.full, backgroundColor: colors.grayMid, alignSelf: 'center' }}
              />
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text
                  accessibilityRole="header"
                  style={{ fontFamily: fonts.bold, fontSize: 19, color: colors.text, flex: 1 }}>
                  {scope ? t('checkout.location.titleInProvince', { province: scopeName }) : t('checkout.location.title')}
                </Text>
                <Pressable
                  onPress={() => setOpen(false)}
                  accessibilityRole="button"
                  accessibilityLabel={t('common.close')}
                  style={{ width: 44, height: 44, marginRight: -10, alignItems: 'center', justifyContent: 'center' }}>
                  <X color={colors.text} size={22} />
                </Pressable>
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: spacing.sm,
                  height: 48,
                  paddingLeft: spacing.sm + 4,
                  paddingRight: spacing.sm,
                  borderWidth: 2,
                  borderColor: colors.primary,
                  borderRadius: radius.sm,
                }}>
                <Search color={colors.textMuted} size={18} />
                {scope ? (
                  <Pressable
                    onPress={() => setScope(null)}
                    accessibilityRole="button"
                    accessibilityLabel={t('checkout.location.removeProvince', { province: scopeName })}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 4,
                      height: 30,
                      paddingLeft: 10,
                      paddingRight: 8,
                      borderRadius: radius.full,
                      backgroundColor: colors.primary,
                    }}>
                    <Text style={{ fontFamily: fonts.semiBold, fontSize: 13, color: colors.white }}>{scope}</Text>
                    <X color={colors.white} size={14} strokeWidth={2.5} />
                  </Pressable>
                ) : null}
                <TextInput
                  value={query}
                  onChangeText={setQuery}
                  autoFocus
                  autoCorrect={false}
                  placeholder={
                    scope
                      ? t('checkout.location.searchInProvince', { province: scopeName })
                      : t('checkout.location.search')
                  }
                  accessibilityLabel={
                    scope
                      ? t('checkout.location.searchInProvince', { province: scopeName })
                      : t('checkout.location.search')
                  }
                  placeholderTextColor={colors.textMuted}
                  style={[
                    {
                      flex: 1,
                      minWidth: 0,
                      height: '100%',
                      fontFamily: fonts.regular,
                      fontSize: 16,
                      color: colors.text,
                    },
                    // The surrounding box already shows focus, so hide the browser ring on web.
                    Platform.OS === 'web' ? ({ outlineStyle: 'none' } as object) : null,
                  ]}
                />
                {query ? (
                  <Pressable
                    onPress={() => setQuery('')}
                    accessibilityRole="button"
                    accessibilityLabel={t('checkout.location.clear')}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: radius.full,
                      backgroundColor: colors.lavenderMid,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <X color={colors.text} size={14} strokeWidth={2.5} />
                  </Pressable>
                ) : null}
              </View>
            </View>

            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingBottom: spacing.lg }}>
              {browsing ? (
                <>
                  <Row onPress={() => NEAREST[0] && pick(NEAREST[0])}>
                    <Navigation color={colors.primary} size={20} />
                    <Text style={{ fontFamily: fonts.semiBold, fontSize: 15, color: colors.primary }}>
                      {t('checkout.location.useCurrent')}
                    </Text>
                  </Row>
                  <SectionLabel>{t('checkout.location.nearest')}</SectionLabel>
                  {NEAREST.map((city, index) => (
                    <Row key={`${city.province}-${city.name}`} onPress={() => pick(city)} selected={isSelected(city)}>
                      <View style={{ flex: 1 }}>
                        <Text style={{ fontFamily: fonts.semiBold, fontSize: 16, color: colors.text }}>{city.name}</Text>
                        <Text style={{ fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted }}>
                          {provinceName(city.province)}
                        </Text>
                      </View>
                      <Text style={{ fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted }}>
                        {index === 0 && city.distanceKm < 10
                          ? t('checkout.location.youAreHere')
                          : t('checkout.location.km', { count: city.distanceKm })}
                      </Text>
                    </Row>
                  ))}
                  <SectionLabel>{t('checkout.location.browseProvince')}</SectionLabel>
                  {CANADIAN_PROVINCES.map((p) => (
                    <ProvinceRow
                      key={p.code}
                      code={p.code}
                      name={provinceName(p.code)}
                      onPress={() => pickProvince(p.code)}
                      countLabel={t('checkout.location.cityCount', { count: searchCities('', p.code).length })}
                    />
                  ))}
                </>
              ) : null}

              {provinceMatches.length > 0 ? (
                <>
                  <SectionLabel>{t('checkout.location.provinces')}</SectionLabel>
                  {provinceMatches.map((p) => (
                    <ProvinceRow
                      key={p.code}
                      code={p.code}
                      name={p.name}
                      query={query}
                      onPress={() => pickProvince(p.code)}
                      countLabel={t('checkout.location.cityCount', { count: searchCities('', p.code).length })}
                    />
                  ))}
                </>
              ) : null}

              {cityMatches.length > 0 ? (
                <>
                  <SectionLabel>
                    {scope
                      ? query.trim()
                        ? t('checkout.location.citiesIn', { province: scopeName })
                        : t('checkout.location.allCitiesIn', { province: scopeName })
                      : t('checkout.location.cities')}
                  </SectionLabel>
                  {cityMatches.map((city) => (
                    <Row key={`${city.province}-${city.name}`} onPress={() => pick(city)} selected={isSelected(city)}>
                      <Highlighted text={city.name} query={query} />
                      {scope ? null : (
                        <Text style={{ fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted }}>
                          {provinceName(city.province)}
                        </Text>
                      )}
                    </Row>
                  ))}
                </>
              ) : null}

              {noResults ? (
                <View style={{ paddingVertical: spacing.xl, paddingHorizontal: spacing.lg, alignItems: 'center', gap: 6 }}>
                  <Text style={{ fontFamily: fonts.semiBold, fontSize: 16, color: colors.text, textAlign: 'center' }}>
                    {t('checkout.location.noResults', { query: query.trim() })}
                  </Text>
                  <Text
                    style={{ fontFamily: fonts.regular, fontSize: 14, color: colors.textMuted, textAlign: 'center', lineHeight: 20 }}>
                    {scope ? t('checkout.location.noResultsInProvince') : t('checkout.location.noResultsHint')}
                  </Text>
                </View>
              ) : null}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <Text
      style={{
        fontFamily: fonts.semiBold,
        fontSize: 12,
        letterSpacing: 0.6,
        textTransform: 'uppercase',
        color: colors.textMuted,
        paddingHorizontal: spacing.lg - 4,
        paddingTop: spacing.md,
        paddingBottom: 6,
      }}>
      {children}
    </Text>
  );
}

function Row({ children, onPress, selected }: { children: React.ReactNode; onPress: () => void; selected?: boolean }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm + 4,
        minHeight: 52,
        paddingHorizontal: spacing.lg - 4,
        paddingVertical: spacing.sm,
        backgroundColor: selected ? colors.lavenderLight : pressed || hovered ? colors.lavender : 'transparent',
      })}>
      {children}
    </Pressable>
  );
}

function ProvinceRow({
  code,
  name,
  query = '',
  countLabel,
  onPress,
}: {
  code: string;
  name: string;
  query?: string;
  countLabel: string;
  onPress: () => void;
}) {
  return (
    <Row onPress={onPress}>
      <View
        style={{
          width: 36,
          height: 28,
          borderRadius: 6,
          backgroundColor: colors.lavenderLight,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <Text style={{ fontFamily: fonts.bold, fontSize: 12, color: colors.primary }}>{code}</Text>
      </View>
      <Highlighted text={name} query={query} />
      <Text style={{ fontFamily: fonts.regular, fontSize: 13, color: colors.textMuted }}>{countLabel}</Text>
      <ChevronRight color={colors.textMuted} size={18} />
    </Row>
  );
}

function Highlighted({ text, query }: { text: string; query: string }) {
  const [before, match, after] = splitMatch(text, query);
  return (
    <Text style={{ flex: 1, fontFamily: fonts.regular, fontSize: 16, color: colors.text }}>
      {before}
      {match ? <Text style={{ fontFamily: fonts.bold }}>{match}</Text> : null}
      {after}
    </Text>
  );
}
